import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// No more fallback page - we'll use the full App
// but we'll modify it to be desktop-focused for preview
createRoot(document.getElementById("root")!).render(<App />);
