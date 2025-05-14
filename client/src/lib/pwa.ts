/**
 * Progressive Web App utilities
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
    window.addEventListener('load', async () => {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('ServiceWorker registration successful with scope:', registration.scope);
      } catch (error) {
        console.error('ServiceWorker registration failed:', error);
      }
    });
  }
}

// Check if the app is installed
export function isAppInstalled(): boolean {
  // Check if the app is in standalone mode (PWA installed)
  return window.matchMedia('(display-mode: standalone)').matches || 
        (window.navigator as any).standalone === true;
}

// Listen for beforeinstallprompt event and store it for later use
export function setupInstallPrompt() {
  console.log('Setting up install prompt listener');
  window.deferredPrompt = null;
  
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    // Prevent Chrome 67+ from automatically showing the prompt
    e.preventDefault();
    console.log('Before install prompt fired!');
    // Stash the event so it can be triggered later
    window.deferredPrompt = e as BeforeInstallPromptEvent;
  });
  
  // Listen for app installed event
  window.addEventListener('appinstalled', () => {
    // Clear the deferredPrompt
    window.deferredPrompt = null;
    // Log or update UI as needed
    console.log('PWA was installed');
  });
}

// Show the install prompt
export async function showInstallPrompt(): Promise<'accepted' | 'dismissed' | null> {
  if (!window.deferredPrompt) {
    console.log('No installation prompt available');
    return null;
  }
  
  // Show the prompt
  window.deferredPrompt.prompt();
  
  // Wait for the user to respond to the prompt
  const choiceResult = await window.deferredPrompt.userChoice;
  
  // Clear the deferredPrompt variable
  window.deferredPrompt = null;
  
  return choiceResult.outcome;
}

// Initialize offline mode
export function initOfflineMode() {
  // Set up online/offline status listeners
  window.addEventListener('online', () => {
    document.body.classList.remove('offline');
    document.body.classList.add('online');
    // Notify any components that need to know about connectivity changes
    window.dispatchEvent(new CustomEvent('connectivity-changed', { detail: { online: true } }));
  });
  
  window.addEventListener('offline', () => {
    document.body.classList.remove('online');
    document.body.classList.add('offline');
    // Notify any components that need to know about connectivity changes
    window.dispatchEvent(new CustomEvent('connectivity-changed', { detail: { online: false } }));
  });
  
  // Set initial state
  if (navigator.onLine) {
    document.body.classList.add('online');
  } else {
    document.body.classList.add('offline');
  }
}

// Initialize PWA functionality
export function initPWA() {
  registerServiceWorker();
  setupInstallPrompt();
  initOfflineMode();
}