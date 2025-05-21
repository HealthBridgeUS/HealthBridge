import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./App";
import "./index.css";
import "./lib/i18n"; // Import for side effects only - ensures i18n is initialized

// Simplified approach to avoid context provider nesting issues
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
