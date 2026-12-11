import type { FulfilmentMethod, PaymentMethod } from "./types/cart";

export const deliveryFee = 10;
export const freeDeliveryMinimum = 100;
export const fulfilmentMethods: readonly FulfilmentMethod[] = ["Delivery", "Collection"];
export const paymentMethods: readonly PaymentMethod[] = ["Card", "FPX online banking"];

export function calculateDelivery(method: FulfilmentMethod, subtotal: number): number {
  return method === "Delivery" && subtotal > 0 && subtotal < freeDeliveryMinimum ? deliveryFee : 0;
}

export function calculateOrderTotal(subtotal: number, delivery: number): number {
  return subtotal + delivery;
}
