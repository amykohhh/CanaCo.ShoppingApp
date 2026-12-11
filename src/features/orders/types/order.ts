import type { CartLine, FulfilmentMethod, PaymentMethod } from "../../cart/types/cart";

export type Order = {
  id: string;
  date: Date;
  items: CartLine[];
  total: number;
  method: FulfilmentMethod;
  payment: PaymentMethod;
  address: string;
};
