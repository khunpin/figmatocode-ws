import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ButtonDemo } from "./components/ui/Button.demo";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ButtonDemo />
  </StrictMode>
);
