import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { colors } from "../../../shared/styles/theme";
import { categories } from "../constants";
import type { Category } from "../types/catalog";
import { categoryGridStyles as styles } from "../styles/categories";

const categoryIcons: Record<Category, keyof typeof MaterialCommunityIcons.glyphMap> = {
  "All treats": "food-outline",
  Cookies: "cookie-outline",
  Cakes: "cake-variant-outline",
  "Matcha & tea": "cup-outline",
  "Gift boxes": "gift-outline",
};

type CategoryGridProps = {
  activeCategory: Category;
  onSelect: (category: Category) => void;
};

export function CategoryGrid({ activeCategory, onSelect }: CategoryGridProps) {
  return (
    <View style={styles.grid}>
      {categories.map((category) => {
        const isActive = category === activeCategory;

        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            key={category}
            onPress={() => onSelect(category)}
            style={[styles.card, isActive && styles.activeCard]}
          >
            <View style={styles.cardContent}>
              <MaterialCommunityIcons
                color={colors.deep}
                name={categoryIcons[category]}
                size={20}
              />
              <Text style={styles.cardText}>{category}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
