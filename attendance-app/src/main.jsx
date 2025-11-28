import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // optional; you can leave as-is or delete this import

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
