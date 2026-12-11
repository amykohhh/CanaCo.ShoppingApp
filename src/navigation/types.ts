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

export type IconName =
  | "home-outline"
  | "home"
  | "storefront-outline"
  | "storefront"
  | "heart-outline"
  | "heart"
  | "receipt-outline"
  | "receipt"
  | "person-outline"
  | "person"
  | "bag-outline"
  | "cart-outline"
  | "checkmark-circle"
  | "remove"
  | "add"
  | "chevron-back"
  | "arrow-forward";

export type Tab = {
  name: TabScreen;
  icon: IconName;
  activeIcon: IconName;
};
