import { Text } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { EmptyState } from "../../../shared/components/EmptyState";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { sharedStyles } from "../../../shared/styles/components";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { getNextOrderStage } from "../constants";
import { ordersStyles as styles } from "../styles/orders";
import type { OrdersScreenProps } from "../types/screens";

export function OrdersScreen({ orders, shop, setTracking, tracking }: OrdersScreenProps) {
  return (
    <>
      <PageTitle
        description="Review and track orders placed in this session."
        eyebrow="THE BAKEHOUSE"
        title="Your orders"
      />
      {orders.length ? (
        orders.map((order) => (
          <Panel key={order.id}>
            <Text style={sharedStyles.subheading}>{order.id}</Text>
            <Text style={sharedStyles.bodyText}>
              {order.date.toLocaleDateString("en-MY", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}{" "}
              · {order.method}
            </Text>
            {order.items.map(({ product, quantity }) => (
              <Text key={product.id} style={sharedStyles.bodyText}>
                {quantity} × {product.name}
              </Text>
            ))}
            <Text style={sharedStyles.productPrice}>{formatCurrency(order.total)}</Text>
            <ActionButton
              onPress={() => setTracking(tracking === order.id ? null : order.id)}
              secondary
              title={tracking === order.id ? "Hide tracking" : "Track order"}
            />
            {tracking === order.id ? (
              <Text style={[sharedStyles.infoCallout, styles.trackingInfo]}>
                Order received. Next: {getNextOrderStage(order.method).toLowerCase()}. Tracking is
                simulated.
              </Text>
            ) : null}
          </Panel>
        ))
      ) : (
        <EmptyState
          icon="receipt-outline"
          message="Orders you place during this session will appear here."
          onBrowse={() => shop()}
          title="No orders yet"
        />
      )}
    </>
  );
}
