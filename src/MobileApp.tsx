import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "./shared/components/AppHeader";
import { BottomTabBar } from "./shared/components/BottomTabBar";
import { ScreenRouter } from "./navigation/ScreenRouter";
import { appStyles } from "./shared/styles/app";
import { useShoppingState } from "./features/shopping/useShoppingState";

export default function MobileApp() {
  const store = useShoppingState();

  return (
    <SafeAreaView edges={["top", "bottom"]} style={appStyles.safeArea}>
      <View style={appStyles.root}>
        <AppHeader
          count={store.count}
          onCart={() => store.go("Cart")}
          onHome={() => store.go("Home")}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={appStyles.keyboardArea}
        >
          <ScrollView
            contentContainerStyle={appStyles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <ScreenRouter store={store} />
          </ScrollView>
        </KeyboardAvoidingView>
        <BottomTabBar
          onNavigate={store.go}
          onShop={() => store.shop()}
          productBack={store.productBack}
          screen={store.screen}
        />
      </View>
    </SafeAreaView>
  );
}
