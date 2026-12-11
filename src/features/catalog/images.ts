import type { ImageSourcePropType } from "react-native";
import type { ProductId } from "./types/catalog";

export const productImages: Record<ProductId, ImageSourcePropType> = {
  cookie: require("../../../public/images/cookie.webp"),
  matcha: require("../../../public/images/matcha.webp"),
  cake: require("../../../public/images/cake.webp"),
  gift: require("../../../public/images/gift.webp"),
  hojicha: require("../../../public/images/hojicha.webp"),
};

export const brandImage = require("../../../public/images/cana-mark-cookie.webp");
export const heroImage = require("../../../public/images/hero.webp");
