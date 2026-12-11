import type { Product } from "../../catalog/types/catalog";

export type FulfilmentMethod = "Delivery" | "Collection";
export type PaymentMethod = "Card" | "FPX online banking";

export type CartLine = {
  product: Product;
  quantity: number;
};
