import { createRoot } from "react-dom/client";
import App from "./App";
import PreviewFallback from "./PreviewFallback";
import "./index.css";

// Check if we're in the Replit preview
const isReplitPreview = window.location.host.includes('replit');

// Use the PreviewFallback component in Replit preview
// and the full App in production deployment
createRoot(document.getElementById("root")!).render(
  isReplitPreview ? <PreviewFallback /> : <App />
);
