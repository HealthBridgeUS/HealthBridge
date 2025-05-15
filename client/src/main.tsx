import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { registerServiceWorker } from "./lib/pwa";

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
