import type { ShoppingStore } from "../../shopping/types/shopping";
import type { Order } from "./order";

export type OrdersScreenProps = Pick<ShoppingStore, "orders" | "shop" | "setTracking" | "tracking">;

export type ConfirmationScreenProps = {
  order: Order;
  onOrders: () => void;
  onShop: () => void;
};
