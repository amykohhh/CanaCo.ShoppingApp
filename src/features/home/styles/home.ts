import { StyleSheet } from "react-native";
import { colors, displayFontFamily } from "../../../shared/styles/theme";

export const homeHeroBackground = "#F0E6D1";

export const homeStyles = StyleSheet.create({
  hero: {
    minHeight: 420,
    justifyContent: "flex-start",
    overflow: "hidden",
    borderRadius: 18,
    padding: 22,
    backgroundColor: homeHeroBackground,
  },
  heroImage: {
    position: "absolute",
    top: "50%",
    right: 0,
    width: "150%",
    height: "68%",
    resizeMode: "cover",
  },
  heroVerticalFade: { ...StyleSheet.absoluteFill, top: "50%" },
  heroEyebrow: { flexDirection: "row", alignItems: "center", gap: 8 },
  heroTitle: {
    marginTop: 14,
    color: colors.ink,
    fontFamily: displayFontFamily,
    fontSize: 36,
    lineHeight: 39,
  },
  heroItalic: { color: colors.deep, fontStyle: "italic", fontWeight: "400" },
  heroBody: {
    maxWidth: 310,
    marginTop: 12,
    marginBottom: 18,
    color: colors.ink,
    lineHeight: 21,
  },
  heroButton: { minHeight: 50, paddingHorizontal: 22, borderRadius: 11 },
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
  linkButton: { flexDirection: "row", alignItems: "center", gap: 4 },
  linkText: { color: colors.deep, fontSize: 14, fontWeight: "600" },
});
