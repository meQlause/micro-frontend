import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
// Side-effect import: attaches a window listener for "payroll:completed"
// as soon as the shell starts, so events aren't missed while no mini-app
// happens to be mounted. See payrollBuffer.ts.
import "./payrollBuffer";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
