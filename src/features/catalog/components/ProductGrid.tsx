import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";
import { heartIcons } from "../../../shared/icons";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { sharedStyles } from "../../../shared/styles/components";
import { colors } from "../../../shared/styles/theme";
import { productImages } from "../images";
import type { Product, ProductId } from "../types/catalog";

export function ProductGrid({
  products,
  saved,
  onOpen,
  onSave,
}: {
  products: readonly Product[];
  saved: readonly ProductId[];
  onOpen: (product: Product) => void;
  onSave: (id: ProductId) => void;
}) {
  return (
    <View style={sharedStyles.productGrid}>
      {products.map((product) => {
        const isSaved = saved.includes(product.id);
        return (
          <View key={product.id} style={sharedStyles.productTile}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`View ${product.name}`}
              onPress={() => onOpen(product)}
            >
              <Image source={productImages[product.id]} style={sharedStyles.productImage} />
              <View style={sharedStyles.productCopy}>
                <Text style={sharedStyles.categoryLabel}>{product.category}</Text>
                <Text style={sharedStyles.productName}>{product.name}</Text>
                <Text style={sharedStyles.productPrice}>{formatCurrency(product.price)}</Text>
              </View>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${isSaved ? "Remove from" : "Save to"} wishlist: ${product.name}`}
              accessibilityState={{ selected: isSaved }}
              onPress={() => onSave(product.id)}
              style={sharedStyles.saveButton}
            >
              <Ionicons
                name={isSaved ? heartIcons.filled : heartIcons.outline}
                size={19}
                color={isSaved ? colors.saved : colors.deep}
              />
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
