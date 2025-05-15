import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { registerServiceWorker } from "./lib/pwa";

// Add type definition for Vite's development variables
declare global {
  interface Window {
    __vite_plugin_react_preamble_installed__?: boolean;
  }
}

// Disable Vite's runtime error overlay in development
if (typeof window !== 'undefined') {
  try {
    // Access the internal hmr config
    if (window.__vite_plugin_react_preamble_installed__) {
      // Attempt to disable the error overlay
      window.addEventListener('error', (event) => {
        // If this is a React context error, prevent it from showing in the overlay
        if (event.message && event.message.includes('dispatcher.useContext')) {
          event.stopPropagation();
          event.preventDefault();
          console.warn('React context error suppressed:', event.message);
        }
      }, true);
    }
  } catch (e) {
    console.warn('Failed to disable React error overlay', e);
  }
}

// Only initialize service worker in production
if ('serviceWorker' in navigator && !window.location.host.includes('replit')) {
  // Delay service worker registration to avoid React initialization issues
  setTimeout(() => {
    try {
      registerServiceWorker();
    } catch (e) {
      console.error("Error registering service worker:", e);
    }
  }, 2000);
}

createRoot(document.getElementById("root")!).render(<App />);
