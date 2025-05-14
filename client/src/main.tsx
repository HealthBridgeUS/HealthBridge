import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initPWA } from "./lib/pwa";

// Initialize Progressive Web App functionality
initPWA();

createRoot(document.getElementById("root")!).render(<App />);
