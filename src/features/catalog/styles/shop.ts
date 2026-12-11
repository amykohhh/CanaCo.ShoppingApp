import { StyleSheet } from "react-native";
import { colors } from "../../../shared/styles/theme";

export const shopStyles = StyleSheet.create({
  chipRow: { gap: 8, paddingVertical: 4 },
  chip: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.cana,
    borderRadius: 22,
  },
  activeChip: { backgroundColor: colors.cana },
  chipText: { color: colors.deep, fontWeight: "600", fontSize: 13 },
  activeChipText: { color: "#FFFFFF" },
  resultsText: { color: colors.deep, fontSize: 13 },
});
