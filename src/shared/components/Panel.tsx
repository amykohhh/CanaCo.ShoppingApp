import type { ReactNode } from "react";
import { View } from "react-native";
import { sharedStyles } from "../styles/components";

export function Panel({ children }: { children: ReactNode }) {
  return <View style={sharedStyles.panel}>{children}</View>;
}
