import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles/globals.scss";
import CartProvider from "./store/CartProvider.tsx";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>
);
