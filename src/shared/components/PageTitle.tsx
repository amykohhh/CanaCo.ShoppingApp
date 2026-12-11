import { Text, View } from "react-native";
import { sharedStyles } from "../styles/components";

export function PageTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <View style={sharedStyles.pageTitle}>
      {eyebrow ? <Text style={sharedStyles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={sharedStyles.heading}>{title}</Text>
      {description ? <Text style={sharedStyles.bodyText}>{description}</Text> : null}
    </View>
  );
}
