import { StyleSheet } from "react-native";
import { colors } from "../../../shared/styles/theme";

export const categoryGridStyles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  card: {
    width: "31.5%",
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DCE4E2",
    borderRadius: 12,
    paddingHorizontal: 8,
    backgroundColor: colors.paper,
  },
  activeCard: { backgroundColor: colors.cloud },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  cardText: {
    flexShrink: 1,
    color: colors.deep,
    fontSize: 13,
    fontWeight: "600",
    textAlign: "left",
  },
});
