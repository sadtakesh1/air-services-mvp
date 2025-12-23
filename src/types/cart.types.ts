import type { Service } from "../mock/services";

export type CartItem = {
  service: Service;
  qty: number;
};

export type CartState = {
  itemsById: Record<string, CartItem>;
};

export type CartAction =
  | { type: "ADD"; service: Service }
  | { type: "REMOVE"; serviceId: string }
  | { type: "CLEAR" };
