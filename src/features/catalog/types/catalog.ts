export type Category = "All treats" | "Cookies" | "Cakes" | "Matcha & tea" | "Gift boxes";
export type ProductCategory = Exclude<Category, "All treats">;
export type ProductId = "cookie" | "matcha" | "cake" | "gift" | "hojicha";

export type Product = {
  id: ProductId;
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  badge: string;
  description: string;
};
