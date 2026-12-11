import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import type { IconName } from "../../navigation/types";
import { colors } from "../styles/theme";
import { sharedStyles as styles } from "../styles/components";

export function ActionButton({
  title,
  onPress,
  icon,
  iconPosition = "end",
  secondary = false,
  disabled = false,
  style,
}: {
  title: string;
  onPress: () => void;
  icon?: IconName;
  iconPosition?: "start" | "end";
  secondary?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton,
        secondary && styles.secondaryButton,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <View style={styles.actionContent}>
        {icon && iconPosition === "start" ? (
          <Ionicons name={icon} size={18} color={secondary ? colors.deep : "#FFFFFF"} />
        ) : null}
        <Text style={[styles.actionText, secondary && styles.secondaryText]}>{title}</Text>
        {icon && iconPosition === "end" ? (
          <Ionicons name={icon} size={18} color={secondary ? colors.deep : "#FFFFFF"} />
        ) : null}
      </View>
    </Pressable>
  );
}
