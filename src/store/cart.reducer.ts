import type { CartAction, CartState } from "../types/cart.types";
export const initialCartState: CartState = {
  itemsById: {},
};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const id = action.service.id;
      const existing = state.itemsById[id];

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: existing
            ? { service: existing.service, qty: existing.qty + 1 }
            : { service: action.service, qty: 1 },
        },
      };
    }

    case "REMOVE": {
      const next = { ...state.itemsById };
      delete next[action.serviceId];
      return { ...state, itemsById: next };
    }

    case "CLEAR":
      return initialCartState;

    default:
      return state;
  }
}
