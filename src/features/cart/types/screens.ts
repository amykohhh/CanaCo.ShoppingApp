import type { ShoppingStore } from "../../shopping/types/shopping";

export type CartScreenProps = Pick<
  ShoppingStore,
  "count" | "delivery" | "go" | "items" | "method" | "shop" | "subtotal" | "updateCart"
>;

export type CheckoutScreenProps = Pick<
  ShoppingStore,
  | "count"
  | "delivery"
  | "go"
  | "items"
  | "method"
  | "payment"
  | "placeOrder"
  | "profile"
  | "setMethod"
  | "setPayment"
  | "setProfileField"
  | "shop"
  | "subtotal"
>;
