import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { tabs } from "../../navigation/tabs";
import { appStyles } from "../styles/app";
import { colors } from "../styles/theme";
import type { Screen, TabScreen } from "../../navigation/types";

export function BottomTabBar({
  screen,
  productBack,
  onNavigate,
  onShop,
}: {
  screen: Screen;
  productBack: Screen;
  onNavigate: (screen: TabScreen) => void;
  onShop: () => void;
}) {
  return (
    <View style={appStyles.tabBar}>
      {tabs.map(({ name, icon, activeIcon }) => {
        const active =
          name === screen ||
          (screen === "Product" && name === (productBack === "Home" ? "Shop" : productBack)) ||
          (["Cart", "Checkout"].includes(screen) && name === "Shop") ||
          (screen === "Confirmation" && name === "Orders");
        return (
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            key={name}
            onPress={() => (name === "Shop" ? onShop() : onNavigate(name))}
            style={appStyles.tab}
          >
            <Ionicons
              name={active ? activeIcon : icon}
              size={20}
              color={active ? colors.cana : colors.deep}
            />
            <Text style={[appStyles.tabLabel, active && appStyles.activeTabLabel]}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
