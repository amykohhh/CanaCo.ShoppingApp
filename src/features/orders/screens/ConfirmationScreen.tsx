import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { sharedStyles } from "../../../shared/styles/components";
import { colors } from "../../../shared/styles/theme";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { confirmationStyles as styles } from "../styles/confirmation";
import type { ConfirmationScreenProps } from "../types/screens";

export function ConfirmationScreen({ order, onOrders, onShop }: ConfirmationScreenProps) {
  return (
    <Panel>
      <View style={sharedStyles.emptyIconCircle}>
        <Ionicons name="checkmark-circle" size={20} color={colors.cana} />
      </View>
      <PageTitle
        description={`Your demo order ${order.id} has been placed. No payment was taken.`}
        eyebrow="ORDER CONFIRMATION"
        title="Thank you!"
      />
      <Text style={[sharedStyles.infoCallout, styles.info]}>
        {order.method} · {formatCurrency(order.total)}
        {order.address ? `\n${order.address}` : ""}
      </Text>
      <ActionButton onPress={onOrders} title="View your order" />
      <ActionButton onPress={onShop} secondary title="Continue shopping" />
    </Panel>
  );
}
