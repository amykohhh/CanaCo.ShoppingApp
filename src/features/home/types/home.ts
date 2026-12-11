import type { Category, Product, ProductId } from "../../catalog/types/catalog";

export type HomeScreenProps = {
  shop: (category?: Category) => void;
  openProduct: (product: Product) => void;
  toggleSave: (id: ProductId) => void;
  saved: readonly ProductId[];
};
