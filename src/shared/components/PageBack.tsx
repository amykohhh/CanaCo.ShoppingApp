import { Pressable, Text } from "react-native";
import { sharedStyles } from "../styles/components";

export function PageBack({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={sharedStyles.backButton}>
      <Text style={sharedStyles.backText}>‹ {label}</Text>
    </Pressable>
  );
}
