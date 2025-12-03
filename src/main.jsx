import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import router from "./Routes/Routes";
import { RouterProvider } from "react-router-dom";
import AuthProvider from "./Context/AuthProvider";
import { DarkModeProvider } from "./Context/ThemeContext/DarkmodeContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <DarkModeProvider>
        <RouterProvider router={router} />
      </DarkModeProvider>
    </AuthProvider>
  </StrictMode>
);
