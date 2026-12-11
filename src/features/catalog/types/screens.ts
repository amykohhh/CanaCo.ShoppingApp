import type { ShoppingStore } from "../../shopping/types/shopping";

export type ShopScreenProps = Pick<
  ShoppingStore,
  | "category"
  | "filtered"
  | "openProduct"
  | "saved"
  | "search"
  | "setCategory"
  | "setSearch"
  | "shop"
  | "toggleSave"
>;

export type ProductScreenProps = Pick<
  ShoppingStore,
  | "cart"
  | "go"
  | "productBack"
  | "quantity"
  | "saved"
  | "selected"
  | "setQuantity"
  | "toggleSave"
  | "updateCart"
>;

export type WishlistScreenProps = Pick<
  ShoppingStore,
  "openProduct" | "saved" | "shop" | "toggleSave"
>;
