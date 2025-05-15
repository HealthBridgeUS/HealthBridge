import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./lib/i18n"; // Import i18n configuration
import { I18nextProvider } from "react-i18next";
import i18n from "./lib/i18n";
import { initPWA } from "./lib/pwa";

// Initialize Progressive Web App functionality
initPWA();

// Create a stable root for the application
const container = document.getElementById("root");
const root = createRoot(container!);

// Wrap the app with all necessary providers
root.render(
  <React.StrictMode>
    <I18nextProvider i18n={i18n}>
      <App />
    </I18nextProvider>
  </React.StrictMode>
);
