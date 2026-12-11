import { StyleSheet } from "react-native";

export const cartStyles = StyleSheet.create({
  cartItem: { flexDirection: "row", alignItems: "center", gap: 12 },
  cartImage: { width: 64, height: 64, borderRadius: 9 },
  cartDetails: { flex: 1 },
  cartControls: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
});
