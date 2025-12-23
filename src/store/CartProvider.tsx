import { createContext, useContext, useReducer, useMemo } from "react";
import type { CartAction, CartState } from "../types/cart.types";
import { cartReducer, initialCartState } from "./cart.reducer";

type CartContextValue = {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
};

const CartContext = createContext<CartContextValue | null>(null);

export default function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context)
    throw new Error(
      "Функция useCart должна использоваться внутри <CartProvider>"
    );
  return context;
}
