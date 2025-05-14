/**
 * Utility for managing offline storage and PWA functionality
 */

const DB_NAME = 'HealthBridgeOfflineDB';
const DB_VERSION = 1;

// Object store names
const APPOINTMENTS_STORE = 'appointment-sync';
const CONTACT_STORE = 'contact-sync';
const FAVORITES_STORE = 'favorites';
const SETTINGS_STORE = 'settings';

interface OfflineRecord {
  id?: number;
  url: string;
  data: any;
  timestamp: number;
}

interface FavoriteClinic {
  id: number;
  name: string;
  address: string;
  savedAt: number;
}

interface UserSettings {
  id?: number;
  language: string;
  notificationsEnabled: boolean;
  dataPreferences: {
    saveSearches: boolean;
    saveClinics: boolean;
    offlineModeEnabled: boolean;
  };
}

// Open IndexedDB connection
async function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      // Create object stores if they don't exist
      if (!db.objectStoreNames.contains(APPOINTMENTS_STORE)) {
        db.createObjectStore(APPOINTMENTS_STORE, { keyPath: 'id', autoIncrement: true });
      }
      
      if (!db.objectStoreNames.contains(CONTACT_STORE)) {
        db.createObjectStore(CONTACT_STORE, { keyPath: 'id', autoIncrement: true });
      }
      
      if (!db.objectStoreNames.contains(FAVORITES_STORE)) {
        db.createObjectStore(FAVORITES_STORE, { keyPath: 'id' });
      }
      
      if (!db.objectStoreNames.contains(SETTINGS_STORE)) {
        db.createObjectStore(SETTINGS_STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    
    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };
    
    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
}

// Save data for offline submission
export async function saveForOfflineSubmission(
  storeName: 'appointment-sync' | 'contact-sync',
  url: string,
  data: any
): Promise<number> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    
    const offlineRecord: OfflineRecord = {
      url,
      data,
      timestamp: Date.now()
    };
    
    const requestId = store.add(offlineRecord);
    
    return new Promise((resolve, reject) => {
      requestId.onsuccess = () => {
        // Request background sync if available
        if ('serviceWorker' in navigator && 'SyncManager' in window) {
          navigator.serviceWorker.ready
            .then((registration) => {
              registration.sync.register(storeName);
            })
            .catch(console.error);
        }
        resolve(requestId.result as number);
      };
      
      requestId.onerror = () => {
        reject(requestId.error);
      };
      
      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (error) {
    console.error('Error saving data for offline submission:', error);
    throw error;
  }
}

// Get all pending offline records
export async function getPendingOfflineRecords(
  storeName: 'appointment-sync' | 'contact-sync'
): Promise<OfflineRecord[]> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    
    const request = store.getAll();
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        resolve(request.result);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
      
      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (error) {
    console.error('Error getting pending offline records:', error);
    return [];
  }
}

// Save a clinic to favorites
export async function saveFavoriteClinic(clinic: FavoriteClinic): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(FAVORITES_STORE, 'readwrite');
    const store = transaction.objectStore(FAVORITES_STORE);
    
    const request = store.put({
      ...clinic,
      savedAt: Date.now()
    });
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        reject(request.error);
      };
      
      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (error) {
    console.error('Error saving favorite clinic:', error);
    throw error;
  }
}

// Get all favorite clinics
export async function getFavoriteClinics(): Promise<FavoriteClinic[]> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(FAVORITES_STORE, 'readonly');
    const store = transaction.objectStore(FAVORITES_STORE);
    
    const request = store.getAll();
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        resolve(request.result);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
      
      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (error) {
    console.error('Error getting favorite clinics:', error);
    return [];
  }
}

// Remove a clinic from favorites
export async function removeFavoriteClinic(clinicId: number): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(FAVORITES_STORE, 'readwrite');
    const store = transaction.objectStore(FAVORITES_STORE);
    
    const request = store.delete(clinicId);
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        reject(request.error);
      };
      
      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (error) {
    console.error('Error removing favorite clinic:', error);
    throw error;
  }
}

// Save user settings
export async function saveUserSettings(settings: UserSettings): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(SETTINGS_STORE, 'readwrite');
    const store = transaction.objectStore(SETTINGS_STORE);
    
    // Only keep one settings record with ID 1
    const updatedSettings = {
      ...settings,
      id: 1
    };
    
    const request = store.put(updatedSettings);
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        resolve();
      };
      
      request.onerror = () => {
        reject(request.error);
      };
      
      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (error) {
    console.error('Error saving user settings:', error);
    throw error;
  }
}

// Get user settings
export async function getUserSettings(): Promise<UserSettings | null> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(SETTINGS_STORE, 'readonly');
    const store = transaction.objectStore(SETTINGS_STORE);
    
    const request = store.get(1);
    
    return new Promise((resolve, reject) => {
      request.onsuccess = () => {
        if (request.result) {
          resolve(request.result);
        } else {
          // Return default settings if none exist
          resolve({
            id: 1,
            language: 'en',
            notificationsEnabled: true,
            dataPreferences: {
              saveSearches: true,
              saveClinics: true,
              offlineModeEnabled: true
            }
          });
        }
      };
      
      request.onerror = () => {
        reject(request.error);
      };
      
      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (error) {
    console.error('Error getting user settings:', error);
    return null;
  }
}

// Check if app is installed (PWA)
export function isAppInstalled(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || 
         (window.navigator as any).standalone === true;
}

// Check if device is online
export function isOnline(): boolean {
  return navigator.onLine;
}

// Register for online/offline events
export function registerConnectivityListeners(
  onlineCallback: () => void,
  offlineCallback: () => void
): void {
  window.addEventListener('online', onlineCallback);
  window.addEventListener('offline', offlineCallback);
}

// Unregister connectivity listeners
export function unregisterConnectivityListeners(
  onlineCallback: () => void,
  offlineCallback: () => void
): void {
  window.removeEventListener('online', onlineCallback);
  window.removeEventListener('offline', offlineCallback);
}

// Request notification permission
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    return 'denied';
  }
  
  if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
    return await Notification.requestPermission();
  }
  
  return Notification.permission;
}

// Get current notification permission state
export function getNotificationPermission(): NotificationPermission | null {
  if (!('Notification' in window)) {
    return null;
  }
  
  return Notification.permission;
}

// Subscribe to push notifications (if we add this feature later)
export async function subscribeToPushNotifications(): Promise<PushSubscription | null> {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    return null;
  }
  
  try {
    const registration = await navigator.serviceWorker.ready;
    
    // You would need a VAPID public key if implementing push notifications
    // const subscription = await registration.pushManager.subscribe({
    //   userVisibleOnly: true,
    //   applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
    // });
    
    // For now, we'll just check if there's an existing subscription
    const subscription = await registration.pushManager.getSubscription();
    
    return subscription;
  } catch (error) {
    console.error('Error subscribing to push notifications:', error);
    return null;
  }
}

// Helper function to convert base64 to Uint8Array (for VAPID key)
// function urlBase64ToUint8Array(base64String: string): Uint8Array {
//   const padding = '='.repeat((4 - base64String.length % 4) % 4);
//   const base64 = (base64String + padding)
//     .replace(/\-/g, '+')
//     .replace(/_/g, '/');
//   
//   const rawData = window.atob(base64);
//   const outputArray = new Uint8Array(rawData.length);
//   
//   for (let i = 0; i < rawData.length; ++i) {
//     outputArray[i] = rawData.charCodeAt(i);
//   }
//   
//   return outputArray;
// }

// Check if the app can be installed (PWA install prompt)
export function checkAppInstallable(
  onCanInstall: (event: BeforeInstallPromptEvent) => void
): void {
  let deferredPrompt: BeforeInstallPromptEvent | null = null;
  
  window.addEventListener('beforeinstallprompt', (event) => {
    // Prevent Chrome 67+ from automatically showing the prompt
    event.preventDefault();
    
    // Stash the event so it can be triggered later
    deferredPrompt = event as BeforeInstallPromptEvent;
    
    // Notify the caller that the app can be installed
    onCanInstall(deferredPrompt);
  });
}

// Custom type for BeforeInstallPromptEvent since it's not in standard types
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

// App installation helper
export async function promptAppInstall(
  event: BeforeInstallPromptEvent
): Promise<'accepted' | 'dismissed'> {
  // Show the install prompt
  await event.prompt();
  
  // Wait for the user to respond to the prompt
  const choiceResult = await event.userChoice;
  
  return choiceResult.outcome;
}