import { StyleSheet } from "react-native";
import { colors } from "../../../shared/styles/theme";

export const homeStyles = StyleSheet.create({
  hero: {
    minHeight: 410,
    justifyContent: "flex-start",
    overflow: "hidden",
    borderRadius: 18,
    padding: 20,
    backgroundColor: "#F1E8D5",
  },
  heroImage: { ...StyleSheet.absoluteFill, top: "48%", width: "100%", height: "52%" },
  heroTint: { ...StyleSheet.absoluteFill, backgroundColor: "#F1E8D5AA" },
  heroTitle: {
    marginTop: 16,
    color: colors.ink,
    fontFamily: "serif",
    fontSize: 36,
    lineHeight: 39,
  },
  heroItalic: { color: colors.deep, fontStyle: "italic", fontWeight: "400" },
  heroBody: { maxWidth: 310, marginTop: 12, marginBottom: 18, color: colors.ink, lineHeight: 21 },
  sectionHeading: {
    color: colors.ink,
    fontFamily: "serif",
    fontSize: 26,
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 4,
  },
  linkText: { color: colors.deep, fontSize: 14, fontWeight: "600", paddingBottom: 5 },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  categoryCard: {
    width: "48%",
    minHeight: 58,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DCE4E2",
    borderRadius: 12,
    padding: 8,
    backgroundColor: colors.paper,
  },
  categoryCardActive: { backgroundColor: colors.cloud },
  categoryCardText: { color: colors.deep, fontSize: 13, fontWeight: "600", textAlign: "center" },
});
