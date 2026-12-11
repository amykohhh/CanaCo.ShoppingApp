import { Pressable, Text, View } from "react-native";
import { sharedStyles } from "../styles/components";

export function QuantityStepper({
  quantity,
  onChange,
  min = 0,
  label,
}: {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  label: string;
}) {
  return (
    <View style={sharedStyles.stepper}>
      <Pressable
        accessibilityLabel={`Decrease ${label}`}
        disabled={quantity <= min}
        onPress={() => onChange(quantity - 1)}
        style={sharedStyles.stepButton}
      >
        <Text style={sharedStyles.stepText}>−</Text>
      </Pressable>
      <Text style={sharedStyles.quantityText}>{quantity}</Text>
      <Pressable
        accessibilityLabel={`Increase ${label}`}
        disabled={quantity >= 99}
        onPress={() => onChange(quantity + 1)}
        style={sharedStyles.stepButton}
      >
        <Text style={sharedStyles.stepText}>+</Text>
      </Pressable>
    </View>
  );
}
