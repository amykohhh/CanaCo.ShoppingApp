export type Screen =
  | "Home"
  | "Shop"
  | "Wishlist"
  | "Orders"
  | "Profile"
  | "Product"
  | "Cart"
  | "Checkout"
  | "Confirmation";

export type TabScreen = Extract<Screen, "Home" | "Shop" | "Wishlist" | "Orders" | "Profile">;

export type Tab = {
  name: TabScreen;
  icon: string;
};
