import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// This is a simple version without any PWA functionality
// PWA features are ONLY enabled in the production deployment
// and completely disabled in the Replit preview

createRoot(document.getElementById("root")!).render(<App />);
