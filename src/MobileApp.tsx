import { useEffect, useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  type ScrollViewInstance,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "./shared/components/AppHeader";
import { BottomTabBar } from "./shared/components/BottomTabBar";
import { ScreenRouter } from "./navigation/ScreenRouter";
import { appStyles } from "./shared/styles/app";
import { useShoppingState } from "./features/shopping/useShoppingState";

export default function MobileApp() {
  const store = useShoppingState();
  const contentScroll = useRef<ScrollViewInstance>(null);

  useEffect(() => {
    contentScroll.current?.scrollTo({ y: 0, animated: false });
  }, [store.screen]);

  return (
    <SafeAreaProvider>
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
              ref={contentScroll}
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
    </SafeAreaProvider>
  );
}
