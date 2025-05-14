const CACHE_NAME = 'healthbridge-v1';
const OFFLINE_URL = '/offline.html';
const CACHED_RESOURCES = [
  '/',
  '/index.html',
  '/offline.html',
  '/assets/HealthBridgeLogo.png',
  '/assets/icon-192x192.png',
  '/assets/icon-512x512.png',
  '/manifest.json'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching files');
        return cache.addAll(CACHED_RESOURCES);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Clearing old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('Service Worker: Claiming clients');
      return self.clients.claim();
    })
  );
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests and browser extension/chrome requests
  if (event.request.method !== 'GET' || 
      !event.request.url.startsWith('http')) {
    return;
  }
  
  // Handle API requests - network first, then offline response
  if (event.request.url.includes('/api/')) {
    return event.respondWith(
      fetch(event.request)
        .catch(() => {
          return new Response(
            JSON.stringify({ error: 'You are currently offline' }),
            {
              status: 503,
              headers: { 'Content-Type': 'application/json' }
            }
          );
        })
    );
  }
  
  // For navigation requests, use a network-first strategy
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return caches.match(OFFLINE_URL)
            .then((response) => {
              return response || new Response('You are offline', {
                status: 503,
                headers: { 'Content-Type': 'text/plain' }
              });
            });
        })
    );
    return;
  }
  
  // For assets, use a cache-first strategy
  event.respondWith(
    cacheMatch(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return timeoutFetch(event.request, 3000)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
              // Cache the successful network response for future use
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, responseToCache);
              });
            }
            return networkResponse;
          })
          .catch(() => {
            // For image requests that fail, return a placeholder
            if (event.request.destination === 'image') {
              return caches.match('/assets/placeholder.png');
            }
            return new Response('Network request failed', {
              status: 503,
              headers: { 'Content-Type': 'text/plain' }
            });
          });
      })
  );
});

// Background sync
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-forms') {
    event.waitUntil(syncOfflineData(event.tag));
  }
});

// Function to check cache for a match
async function cacheMatch(request) {
  try {
    const cachedResponse = await caches.match(request);
    return cachedResponse;
  } catch (error) {
    console.error('Error in cache match:', error);
    return null;
  }
}

// Function to time out fetch requests
function timeoutFetch(request, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error('Network request timed out'));
    }, timeoutMs);
    
    fetch(request).then(
      (response) => {
        clearTimeout(timeoutId);
        resolve(response);
      },
      (err) => {
        clearTimeout(timeoutId);
        reject(err);
      }
    );
  });
}

// Sync offline data
async function syncOfflineData(syncTag) {
  try {
    const db = await openDatabase();
    const offlineData = await db
      .transaction('offlineRequests', 'readonly')
      .objectStore('offlineRequests')
      .getAll();
    
    if (offlineData.length === 0) {
      return;
    }
    
    // Process all stored requests
    const successfulSyncs = [];
    
    for (const item of offlineData) {
      try {
        const response = await fetch(item.url, {
          method: item.method,
          headers: item.headers,
          body: item.body
        });
        
        if (response.ok) {
          successfulSyncs.push(item.id);
        }
      } catch (err) {
        console.error('Failed to sync item:', err);
      }
    }
    
    // Remove successfully synced items
    if (successfulSyncs.length > 0) {
      const txn = db.transaction('offlineRequests', 'readwrite');
      const store = txn.objectStore('offlineRequests');
      
      for (const id of successfulSyncs) {
        store.delete(id);
      }
      
      await txn.complete;
    }
    
    // Notify the client that sync is complete
    const clients = await self.clients.matchAll();
    for (const client of clients) {
      client.postMessage({
        type: 'sync-complete',
        syncedCount: successfulSyncs.length
      });
    }
  } catch (error) {
    console.error('Error syncing offline data:', error);
  }
}

// Open IndexedDB database
function openDatabase() {
  return new Promise((resolve, reject) => {
    const openRequest = indexedDB.open('HealthBridgeOfflineDB', 1);
    
    openRequest.onupgradeneeded = function(event) {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('offlineRequests')) {
        db.createObjectStore('offlineRequests', { keyPath: 'id' });
      }
    };
    
    openRequest.onsuccess = function(event) {
      resolve(event.target.result);
    };
    
    openRequest.onerror = function(event) {
      reject(new Error('IndexedDB error: ' + event.target.error));
    };
  });
}