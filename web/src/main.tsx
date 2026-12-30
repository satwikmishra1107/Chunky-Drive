import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// The public "How it works" and privacy pages load separately, so the drive doesn't download them.
const About = lazy(() => import("./about/About"));
const Privacy = lazy(() => import("./privacy/Privacy"));
const path = window.location.pathname.replace(/\/+$/, "");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {path === "/about" || path === "/privacy" ? (
      <Suspense>{path === "/about" ? <About /> : <Privacy />}</Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
