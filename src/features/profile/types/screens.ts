import type { ShoppingStore } from "../../shopping/types/shopping";

export type ProfileScreenProps = Pick<
  ShoppingStore,
  "notice" | "profile" | "saveProfile" | "setProfileField"
>;
