import { Pressable, Text, View } from "react-native";
import { tabs } from "../../navigation/tabs";
import { appStyles } from "../styles/app";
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
      {tabs.map(({ name, icon }) => {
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
            <Text style={[appStyles.tabIcon, active && appStyles.activeTabIcon]}>{icon}</Text>
            <Text style={[appStyles.tabLabel, active && appStyles.activeTabLabel]}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
