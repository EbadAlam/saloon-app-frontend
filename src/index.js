import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { AuthProvider } from "./contexts/AuthContext";
import { SnackbarProvider } from "./contexts/SnackBarContext";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Snowfall from "react-snowfall";

const rootElement = document.getElementById("root");

const initialData = window.__INITIAL_DATA__ || {};
const helmetContext = {};
const app = (
  <React.StrictMode>
    <Snowfall
      color="#a9c4e8"
      // snowflakeCount={120}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
    <HelmetProvider context={helmetContext}>
      <BrowserRouter>
        <AuthProvider>
          <SnackbarProvider>
            <App initialData={initialData.storeDetails} />
          </SnackbarProvider>
        </AuthProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
  console.log("✅ Hydration complete");
} else {
  createRoot(rootElement).render(app);
  console.log("✅ client-side render complete");
}

reportWebVitals();
