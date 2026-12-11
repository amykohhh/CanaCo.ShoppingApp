import { Text, View } from "react-native";
import { sharedStyles } from "../../../shared/styles/components";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { calculateOrderTotal } from "../constants";
import type { FulfilmentMethod } from "../types/cart";

export function OrderTotals({
  subtotal,
  delivery,
  method,
  checkout = false,
}: {
  subtotal: number;
  delivery: number;
  method: FulfilmentMethod;
  checkout?: boolean;
}) {
  return (
    <View style={sharedStyles.totals}>
      <View style={sharedStyles.totalRow}>
        <Text style={sharedStyles.bodyText}>Subtotal</Text>
        <Text style={sharedStyles.bodyText}>{formatCurrency(subtotal)}</Text>
      </View>
      <View style={sharedStyles.totalRow}>
        <Text style={sharedStyles.bodyText}>
          {checkout && method === "Collection" ? "Collection" : "Delivery"}
        </Text>
        <Text style={sharedStyles.bodyText}>
          {checkout ? (delivery ? formatCurrency(delivery) : "Free") : "Calculated at checkout"}
        </Text>
      </View>
      <View style={[sharedStyles.totalRow, sharedStyles.grandTotal]}>
        <Text style={sharedStyles.totalLabel}>{checkout ? "Total" : "Estimated total"}</Text>
        <Text style={sharedStyles.totalLabel}>
          {formatCurrency(calculateOrderTotal(subtotal, checkout ? delivery : 0))}
        </Text>
      </View>
    </View>
  );
}
