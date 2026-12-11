import { Text } from "react-native";
import { ActionButton } from "./ActionButton";
import { Panel } from "./Panel";
import { sharedStyles } from "../styles/components";

export function EmptyState({
  icon,
  title,
  message,
  onBrowse,
}: {
  icon: string;
  title: string;
  message: string;
  onBrowse: () => void;
}) {
  return (
    <Panel>
      <Text style={sharedStyles.emptyIcon}>{icon}</Text>
      <Text style={sharedStyles.subheading}>{title}</Text>
      <Text style={[sharedStyles.bodyText, sharedStyles.centerText]}>{message}</Text>
      <ActionButton onPress={onBrowse} title="Browse the shop" />
    </Panel>
  );
}
