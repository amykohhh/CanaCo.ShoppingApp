import { StyleSheet } from "react-native";
import { colors } from "../../../shared/styles/theme";

export const productStyles = StyleSheet.create({
  detailImage: { width: "100%", aspectRatio: 1.15, borderRadius: 16 },
  detailPrice: { color: colors.deep, fontSize: 18, fontWeight: "700" },
  detailActions: { flexDirection: "row", alignItems: "center", gap: 10 },
});
