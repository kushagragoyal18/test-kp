import React from "react";
import { createRoot } from "react-dom/client";
import KhusarPhusarLanding from "./components/KhusarPhusarLanding";
import "./styles/khusar-phusar.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <KhusarPhusarLanding />
  </React.StrictMode>,
);
