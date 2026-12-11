import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { sharedStyles } from "../styles/components";
import { colors } from "../styles/theme";

export function PageBack({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={sharedStyles.backButton}>
      <View style={sharedStyles.backContent}>
        <Ionicons name="chevron-back" size={18} color={colors.deep} />
        <Text style={sharedStyles.backText}>{label}</Text>
      </View>
    </Pressable>
  );
}
