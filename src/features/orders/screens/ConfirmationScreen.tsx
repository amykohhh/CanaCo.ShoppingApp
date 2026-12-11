import { Text } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { sharedStyles } from "../../../shared/styles/components";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { confirmationStyles as styles } from "../styles/confirmation";
import type { ConfirmationScreenProps } from "../types/screens";

export function ConfirmationScreen({ order, onOrders, onShop }: ConfirmationScreenProps) {
  return (
    <Panel>
      <Text style={sharedStyles.emptyIcon}>✓</Text>
      <PageTitle
        description={`Your demo order ${order.id} has been placed. No payment was taken.`}
        eyebrow="ORDER CONFIRMATION"
        title="Thank you!"
      />
      <Text style={styles.info}>
        {order.method} · {formatCurrency(order.total)}
        {order.address ? `\n${order.address}` : ""}
      </Text>
      <ActionButton onPress={onOrders} title="View your order" />
      <ActionButton onPress={onShop} secondary title="Continue shopping" />
    </Panel>
  );
}
