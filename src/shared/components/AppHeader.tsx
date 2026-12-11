import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";
import { deliveryBanner } from "../../config/constants";
import { brandImage } from "../../features/catalog/images";
import { appStyles } from "../styles/app";
import { colors } from "../styles/theme";

export function AppHeader({
  count,
  onHome,
  onCart,
}: {
  count: number;
  onHome: () => void;
  onCart: () => void;
}) {
  return (
    <>
      <View style={appStyles.header}>
        <Pressable accessibilityLabel="Cana home" onPress={onHome} style={appStyles.brand}>
          <Image source={brandImage} style={appStyles.brandMark} />
          <Text style={appStyles.brandName}>CANA</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Cart, ${count} items`}
          onPress={onCart}
          style={appStyles.headerCart}
        >
          <Ionicons name="cart-outline" size={20} color={colors.deep} />
          {count > 0 ? <Text style={appStyles.cartBadge}>{count}</Text> : null}
        </Pressable>
      </View>
      <View style={appStyles.promo}>
        <Text style={appStyles.promoText}>{deliveryBanner}</Text>
      </View>
    </>
  );
}
