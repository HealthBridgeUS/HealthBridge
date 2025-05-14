// Service Worker for Health Bridge PWA

const CACHE_NAME = 'healthbridge-v1';
const OFFLINE_URL = '/offline.html';

// Resources to pre-cache
const RESOURCES_TO_PRECACHE = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/static/css/main.css',
  '/static/js/main.js'
];

// Install event - precache static resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(RESOURCES_TO_PRECACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const currentCaches = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return cacheNames.filter(cacheName => !currentCaches.includes(cacheName));
    }).then(cachesToDelete => {
      return Promise.all(cachesToDelete.map(cacheToDelete => {
        return caches.delete(cacheToDelete);
      }));
    }).then(() => self.clients.claim())
  );
});

// Helper function to determine if a request is for an API
const isApiRequest = (url) => {
  return url.pathname.startsWith('/api/');
};

// Helper to check if a resource exists in the cache
async function cacheMatch(request) {
  return await caches.match(request, {
    ignoreSearch: request.url.includes('/static/')
  });
}

// Helper to create a network request with timeout
function timeoutFetch(request, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      reject(new Error('Network request timed out'));
    }, timeoutMs);

    fetch(request).then(
      response => {
        clearTimeout(timeout);
        resolve(response);
      },
      err => {
        clearTimeout(timeout);
        reject(err);
      }
    );
  });
}

// Fetch event - network-first for APIs, cache-first for static resources
self.addEventListener('fetch', event => {
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  const url = new URL(event.request.url);

  // API requests - network first
  if (isApiRequest(url)) {
    event.respondWith(
      timeoutFetch(event.request)
        .then(response => {
          // Cache GET API responses that were successful
          if (event.request.method === 'GET' && response.status === 200) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseToCache);
            });
          }
          return response;
        })
        .catch(error => {
          console.log('API fetch failed, trying cache', error);
          return caches.match(event.request).then(cachedResponse => {
            if (cachedResponse) {
              return cachedResponse;
            }
            
            // If it's a critical API for clinic data, return empty data
            if (url.pathname.includes('/api/clinics')) {
              return new Response(JSON.stringify([]), {
                headers: { 'Content-Type': 'application/json' }
              });
            }
            
            // Return appropriate offline response for other API requests
            return new Response(JSON.stringify({ offline: true, message: 'You are offline' }), {
              headers: { 'Content-Type': 'application/json' }
            });
          });
        })
    );
    return;
  }

  // HTML page requests - network first with offline fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      timeoutFetch(event.request)
        .then(response => {
          return response;
        })
        .catch(() => {
          return caches.match(OFFLINE_URL).then(response => {
            return response || caches.match('/');
          });
        })
    );
    return;
  }

  // Static assets - cache first
  event.respondWith(
    cacheMatch(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        
        // If not in cache, get from network
        return timeoutFetch(event.request)
          .then(response => {
            // Cache the response if it's valid
            if (response.status === 200) {
              const responseToCache = response.clone();
              caches.open(CACHE_NAME).then(cache => {
                cache.put(event.request, responseToCache);
              });
            }
            return response;
          })
          .catch(error => {
            console.log('Static resource fetch failed', error);
            // For image requests, return a placeholder
            if (event.request.destination === 'image') {
              return caches.match('/icons/placeholder.png');
            }
            throw error;
          });
      })
  );
});

// Background sync for offline form submissions
self.addEventListener('sync', event => {
  if (event.tag === 'appointment-sync' || event.tag === 'contact-sync') {
    event.waitUntil(syncOfflineData(event.tag));
  }
});

// Helper function to sync offline data
async function syncOfflineData(syncTag) {
  try {
    const db = await openDatabase();
    const objectStore = db.transaction(syncTag, 'readwrite').objectStore(syncTag);
    const allRecords = await objectStore.getAll();

    for (const record of allRecords) {
      try {
        // Attempt to post the data to the server
        await fetch(record.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(record.data)
        });
        
        // If successful, remove from IndexedDB
        await objectStore.delete(record.id);
      } catch (error) {
        console.error('Failed to sync record:', error);
        // Keep in IndexedDB to try again later
      }
    }
    
    db.close();
  } catch (error) {
    console.error('Error syncing offline data:', error);
  }
}

// Helper function to open IndexedDB
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('HealthBridgeOfflineDB', 1);
    
    request.onupgradeneeded = event => {
      const db = event.target.result;
      
      // Create object stores for different types of offline data
      if (!db.objectStoreNames.contains('appointment-sync')) {
        db.createObjectStore('appointment-sync', { keyPath: 'id', autoIncrement: true });
      }
      
      if (!db.objectStoreNames.contains('contact-sync')) {
        db.createObjectStore('contact-sync', { keyPath: 'id', autoIncrement: true });
      }
    };
    
    request.onsuccess = event => resolve(event.target.result);
    request.onerror = event => reject(event.target.error);
  });
}

// Push notification event
self.addEventListener('push', event => {
  if (!event.data) return;
  
  try {
    const data = event.data.json();
    const options = {
      body: data.body || 'New notification from Health Bridge',
      icon: '/icons/icon-192x192.png',
      badge: '/icons/badge-72x72.png',
      data: {
        url: data.url || '/'
      }
    };
    
    event.waitUntil(
      self.registration.showNotification(data.title || 'Health Bridge', options)
    );
  } catch (error) {
    console.error('Error showing notification:', error);
  }
});

// Notification click event
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(clientList => {
      // If a window client is already open, focus it
      for (const client of clientList) {
        if (client.url === event.notification.data.url && 'focus' in client) {
          return client.focus();
        }
      }
      
      // Otherwise open a new window
      if (clients.openWindow) {
        return clients.openWindow(event.notification.data.url);
      }
    })
  );
});