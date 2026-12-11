import { useState } from "react";
import { Alert } from "react-native";
import { products } from "../catalog/constants";
import { calculateDelivery } from "../cart/constants";
import type { FulfilmentMethod } from "../cart/types/cart";
import { firstOrderNumber, orderIdPrefix } from "../orders/constants";
import type { PaymentMethod } from "../cart/types/cart";
import { emptyProfile } from "../profile/constants";
import type { Profile } from "../profile/types/profile";
import type { Category, Product, ProductId } from "../catalog/types/catalog";
import type { Screen } from "../../navigation/types";
import type { ShoppingStore } from "./types/shopping";

export function useShoppingState(): ShoppingStore {
  const [screen, setScreen] = useState<Screen>("Home");
  const [category, setCategory] = useState<Category>("All treats");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Product>(products[0]);
  const [productBack, setProductBack] = useState<Screen>("Shop");
  const [quantity, setQuantity] = useState(1);
  const [saved, setSaved] = useState<ProductId[]>([]);
  const [cart, setCart] = useState<Partial<Record<ProductId, number>>>({});
  const [method, setMethod] = useState<FulfilmentMethod>("Delivery");
  const [payment, setPayment] = useState<PaymentMethod>("Card");
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [orders, setOrders] = useState<ShoppingStore["orders"]>([]);
  const [tracking, setTracking] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const items = products.flatMap((product) =>
    cart[product.id] ? [{ product, quantity: cart[product.id]! }] : [],
  );
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);
  const delivery = calculateDelivery(method, subtotal);
  const filtered = products.filter(
    (product) =>
      (category === "All treats" || product.category === category) &&
      `${product.name} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const currentOrder = orders[0];

  const go = (nextScreen: Screen) => {
    setNotice("");
    setScreen(nextScreen);
  };
  const shop = (nextCategory: Category = "All treats") => {
    setCategory(nextCategory);
    setSearch("");
    go("Shop");
  };
  const openProduct = (product: Product) => {
    setProductBack(screen);
    setSelected(product);
    setQuantity(1);
    go("Product");
  };
  const toggleSave = (id: ProductId) =>
    setSaved((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  const updateCart = (id: ProductId, nextQuantity: number) =>
    setCart((previous) => {
      const next = { ...previous };
      if (nextQuantity <= 0) delete next[id];
      else next[id] = Math.min(99, nextQuantity);
      return next;
    });
  const setProfileField = (field: keyof Profile, value: string) =>
    setProfile((previous) => ({ ...previous, [field]: value }));
  const placeOrder = () => {
    if (!profile.name.trim() || !profile.email.trim() || !profile.phone.trim()) {
      Alert.alert("Add your contact details", "Please enter your name, email and phone number.");
      return;
    }
    if (method === "Delivery" && !profile.address.trim()) {
      Alert.alert("Add a delivery address", "Please enter the address for your delivery.");
      return;
    }
    setOrders((previous) => [
      {
        id: `${orderIdPrefix}-${firstOrderNumber + previous.length}`,
        date: new Date(),
        items,
        total: subtotal + delivery,
        method,
        payment,
        address: method === "Delivery" ? profile.address : "",
      },
      ...previous,
    ]);
    setCart({});
    go("Confirmation");
  };
  const saveProfile = () => setNotice("Profile saved for this session.");

  return {
    screen,
    category,
    search,
    selected,
    productBack,
    quantity,
    saved,
    cart,
    method,
    payment,
    profile,
    orders,
    tracking,
    notice,
    items,
    count,
    subtotal,
    delivery,
    filtered,
    currentOrder,
    go,
    shop,
    openProduct,
    toggleSave,
    updateCart,
    setCategory,
    setSearch,
    setQuantity,
    setMethod,
    setPayment,
    setProfileField,
    setTracking,
    placeOrder,
    saveProfile,
  };
}
