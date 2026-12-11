import { Text, TextInput, View } from "react-native";
import { sharedStyles } from "../styles/components";

export function TextField({
  label,
  value,
  onChangeText,
  keyboardType = "default",
  multiline = false,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: "default" | "email-address" | "phone-pad";
  multiline?: boolean;
}) {
  return (
    <View style={sharedStyles.fieldGroup}>
      <Text style={sharedStyles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={keyboardType === "email-address" ? "none" : "sentences"}
        keyboardType={keyboardType}
        multiline={multiline}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor="#7B8382"
        style={[sharedStyles.input, multiline && sharedStyles.multilineInput]}
        value={value}
      />
    </View>
  );
}
