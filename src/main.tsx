import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Add error boundary for production
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

const root = createRoot(rootElement);

// Add error handling
try {
  root.render(<App />);
} catch (error) {
  console.error("Failed to render app:", error);
  rootElement.innerHTML = `
    <div style="padding: 20px; font-family: Arial, sans-serif;">
      <h1>Something went wrong</h1>
      <p>Please refresh the page or contact support.</p>
      <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; overflow-x: auto;">${error}</pre>
    </div>
  `;
}
