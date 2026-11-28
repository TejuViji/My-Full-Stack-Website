// The starting point of the app.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// 1. Find the empty div in index.html (plain JavaScript, as in Class 5).
const container = document.getElementById("app");

// 2. Tell React to draw the <App /> component inside it.
//    StrictMode adds extra checks while you develop.
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);
