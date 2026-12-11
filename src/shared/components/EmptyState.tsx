import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import type { IconName } from "../../navigation/types";
import { ActionButton } from "./ActionButton";
import { Panel } from "./Panel";
import { sharedStyles } from "../styles/components";
import { colors } from "../styles/theme";

export function EmptyState({
  icon,
  title,
  message,
  onBrowse,
}: {
  icon: IconName;
  title: string;
  message: string;
  onBrowse: () => void;
}) {
  return (
    <Panel>
      <View style={sharedStyles.emptyIconCircle}>
        <Ionicons name={icon} size={20} color={colors.cana} />
      </View>
      <Text style={[sharedStyles.regularHeading, sharedStyles.centerText]}>{title}</Text>
      <Text style={[sharedStyles.bodyText, sharedStyles.centerText]}>{message}</Text>
      <ActionButton
        icon="arrow-forward"
        onPress={onBrowse}
        style={{ alignSelf: "center" }}
        title="Browse the shop"
      />
    </Panel>
  );
}
