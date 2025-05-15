/**
 * Progressive Web App utilities
 * Provides safe initialization of PWA features with proper error handling
 */

// Define the BeforeInstallPromptEvent interface since it's not in the standard lib
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

// Extend the Window interface
declare global {
  interface Window {
    deferredPrompt: BeforeInstallPromptEvent | null;
  }
}

// Register the service worker
export function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    try {
      // Use a timeout to ensure this happens after other critical processes
      setTimeout(async () => {
        try {
          const registration = await navigator.serviceWorker.register('/sw.js');
          console.log('ServiceWorker registration successful with scope:', registration.scope);
        } catch (error) {
          console.error('ServiceWorker registration failed:', error);
        }
      }, 1000);
    } catch (e) {
      console.error('Error setting up service worker registration:', e);
    }
  }
}

// Check if the app is installed - used for UI customization
export function isAppInstalled(): boolean {
  try {
    // Check using multiple methods for cross-browser compatibility
    const displayModeStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const displayModeFullscreen = window.matchMedia('(display-mode: fullscreen)').matches;
    const displayModeMinimalUi = window.matchMedia('(display-mode: minimal-ui)').matches;
    const isAppleStandalone = Boolean((window.navigator as any).standalone);
    
    return displayModeStandalone || 
           displayModeFullscreen || 
           displayModeMinimalUi || 
           isAppleStandalone;
  } catch (e) {
    console.error('Error checking app installation status:', e);
    return false;
  }
}

// Listen for beforeinstallprompt event and store it for later use
export function setupInstallPrompt() {
  try {
    // Initialize or reset the deferred prompt
    window.deferredPrompt = null;
    
    // Add the event listener
    window.addEventListener('beforeinstallprompt', (e: Event) => {
      try {
        // Prevent Chrome 67+ from automatically showing the prompt
        e.preventDefault();
        console.log('Install prompt event captured');
        // Stash the event so it can be triggered later
        window.deferredPrompt = e as BeforeInstallPromptEvent;
      } catch (error) {
        console.error('Error processing install prompt:', error);
      }
    });
    
    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
      try {
        // Clear the deferredPrompt
        window.deferredPrompt = null;
        // Log or update UI as needed
        console.log('PWA was installed successfully');
        // Dispatch custom event for components to react to installation
        window.dispatchEvent(new CustomEvent('app-installed'));
      } catch (error) {
        console.error('Error handling app installed event:', error);
      }
    });
  } catch (e) {
    console.error('Error setting up install prompt handlers:', e);
  }
}

// Show the install prompt
export async function showInstallPrompt(): Promise<'accepted' | 'dismissed' | null> {
  try {
    if (!window.deferredPrompt) {
      console.log('No installation prompt available');
      return null;
    }
    
    // Show the prompt
    await window.deferredPrompt.prompt();
    
    // Wait for the user to respond to the prompt
    const choiceResult = await window.deferredPrompt.userChoice;
    
    // Clear the deferredPrompt variable
    window.deferredPrompt = null;
    
    return choiceResult.outcome;
  } catch (e) {
    console.error('Error showing install prompt:', e);
    return null;
  }
}

// Initialize offline mode detection and handling
export function initOfflineMode() {
  try {
    // Helper function to update the UI based on connectivity
    const updateOnlineStatus = (online: boolean) => {
      try {
        if (online) {
          document.body.classList.remove('offline');
          document.body.classList.add('online');
        } else {
          document.body.classList.remove('online');
          document.body.classList.add('offline');
        }
        // Notify components about connectivity change
        window.dispatchEvent(new CustomEvent('connectivity-changed', { 
          detail: { online }
        }));
      } catch (error) {
        console.error('Error updating online status UI:', error);
      }
    };
    
    // Set up event listeners
    window.addEventListener('online', () => updateOnlineStatus(true));
    window.addEventListener('offline', () => updateOnlineStatus(false));
    
    // Set initial state
    updateOnlineStatus(navigator.onLine);
  } catch (e) {
    console.error('Error initializing offline mode:', e);
  }
}

// Safe initialization function for all PWA features
export function initPWA() {
  try {
    // Only run this in browser environments
    if (typeof window !== 'undefined') {
      registerServiceWorker();
      setupInstallPrompt();
      initOfflineMode();
    }
  } catch (e) {
    console.error('Error initializing PWA features:', e);
  }
}