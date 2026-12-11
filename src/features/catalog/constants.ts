import type { Category, Product } from "./types/catalog";

export const categories: readonly Category[] = [
  "All treats",
  "Cookies",
  "Cakes",
  "Matcha & tea",
  "Gift boxes",
];

export const products: readonly Product[] = [
  {
    id: "cookie",
    name: "Sea Salt Choc Chunk",
    category: "Cookies",
    price: 9,
    unit: "1 cookie",
    badge: "BAKEHOUSE FAVOURITE",
    description:
      "A golden, crisp edge and a soft centre folded with generous chunks of dark chocolate. Finished with a little flaky sea salt.",
  },
  {
    id: "matcha",
    name: "Iced Matcha Latte",
    category: "Matcha & tea",
    price: 15,
    unit: "1 drink",
    badge: "",
    description:
      "Japanese matcha, whisked to order and poured over cold milk and ice. Earthy, creamy and gently sweet.",
  },
  {
    id: "cake",
    name: "Basque Burnt Cheesecake",
    category: "Cakes",
    price: 18,
    unit: "1 slice",
    badge: "",
    description:
      "Deeply caramelised on top and silky in the middle. Our take on the Basque classic, baked slowly and served by the slice.",
  },
  {
    id: "gift",
    name: "The Little Cana Box",
    category: "Gift boxes",
    price: 58,
    unit: "1 box",
    badge: "MADE FOR GIFTING",
    description:
      "Six of our signature Sea Salt Choc Chunk cookies, tucked into a ribbon-tied Cana Blue box. A thoughtful little gift for any day.",
  },
  {
    id: "hojicha",
    name: "Iced Hojicha Latte",
    category: "Matcha & tea",
    price: 15,
    unit: "1 drink",
    badge: "",
    description: "Roasted Japanese green tea with toasty notes, poured over cold milk and ice.",
  },
];
