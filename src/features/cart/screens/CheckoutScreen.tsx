import { Text, View } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { EmptyState } from "../../../shared/components/EmptyState";
import { PageBack } from "../../../shared/components/PageBack";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { TextField } from "../../../shared/components/TextField";
import { sharedStyles } from "../../../shared/styles/components";
import { OrderTotals } from "../components/OrderTotals";
import { fulfilmentMethods, paymentMethods } from "../constants";
import { checkoutStyles as styles } from "../styles/checkout";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import type { CheckoutScreenProps } from "../types/screens";

export function CheckoutScreen({
  count,
  delivery,
  go,
  items,
  method,
  payment,
  placeOrder,
  profile,
  setMethod,
  setPayment,
  setProfileField,
  shop,
  subtotal,
}: CheckoutScreenProps) {
  return (
    <>
      <PageBack label="Back to cart" onPress={() => go("Cart")} />
      <PageTitle
        description="This is a demo checkout. No payment will be collected."
        title="Checkout"
      />
      {count ? (
        <>
          <Panel>
            <Text style={sharedStyles.subheading}>Contact details</Text>
            <TextField
              label="Full name"
              onChangeText={(value) => setProfileField("name", value)}
              value={profile.name}
            />
            <TextField
              keyboardType="email-address"
              label="Email address"
              onChangeText={(value) => setProfileField("email", value)}
              value={profile.email}
            />
            <TextField
              keyboardType="phone-pad"
              label="Phone number"
              onChangeText={(value) => setProfileField("phone", value)}
              value={profile.phone}
            />
          </Panel>
          <Panel>
            <Text style={sharedStyles.subheading}>Delivery or collection</Text>
            <View style={styles.optionRow}>
              {fulfilmentMethods.map((value) => (
                <ActionButton
                  key={value}
                  onPress={() => setMethod(value)}
                  secondary={method !== value}
                  title={value}
                />
              ))}
            </View>
            {method === "Delivery" ? (
              <TextField
                label="Delivery address"
                multiline
                onChangeText={(value) => setProfileField("address", value)}
                value={profile.address}
              />
            ) : (
              <Text style={sharedStyles.bodyText}>Cana & Co. bakehouse, Kuala Lumpur.</Text>
            )}
          </Panel>
          <Panel>
            <Text style={sharedStyles.subheading}>Payment</Text>
            <View style={styles.optionRow}>
              {paymentMethods.map((value) => (
                <ActionButton
                  key={value}
                  onPress={() => setPayment(value)}
                  secondary={payment !== value}
                  title={value}
                />
              ))}
            </View>
            <Text style={sharedStyles.bodyText}>
              Your selection is simulated. Do not enter payment details.
            </Text>
          </Panel>
          <Panel>
            <Text style={sharedStyles.subheading}>Order summary</Text>
            {items.map(({ product, quantity }) => (
              <View key={product.id} style={sharedStyles.totalRow}>
                <Text style={sharedStyles.bodyText}>
                  {quantity} × {product.name}
                </Text>
                <Text style={sharedStyles.bodyText}>
                  {formatCurrency(product.price * quantity)}
                </Text>
              </View>
            ))}
            <OrderTotals checkout delivery={delivery} method={method} subtotal={subtotal} />
            <ActionButton icon="arrow-forward" onPress={placeOrder} title="Place demo order" />
          </Panel>
        </>
      ) : (
        <EmptyState
          icon="cart-outline"
          message="Add a treat to continue to checkout."
          onBrowse={() => shop()}
          title="Your cart is empty"
        />
      )}
    </>
  );
}
