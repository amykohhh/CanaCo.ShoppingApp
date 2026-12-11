import type { Tab } from "./types";
import { heartIcons } from "../shared/icons";

export const tabs: readonly Tab[] = [
  { name: "Home", icon: "home-outline", activeIcon: "home" },
  { name: "Shop", icon: "storefront-outline", activeIcon: "storefront" },
  { name: "Wishlist", icon: heartIcons.outline, activeIcon: heartIcons.filled },
  { name: "Orders", icon: "receipt-outline", activeIcon: "receipt" },
  { name: "Profile", icon: "person-outline", activeIcon: "person" },
];
