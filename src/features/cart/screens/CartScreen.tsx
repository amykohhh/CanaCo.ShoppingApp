import { Image, Text, View } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { EmptyState } from "../../../shared/components/EmptyState";
import { PageBack } from "../../../shared/components/PageBack";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { QuantityStepper } from "../../../shared/components/QuantityStepper";
import { sharedStyles } from "../../../shared/styles/components";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { productImages } from "../../catalog/images";
import { OrderTotals } from "../components/OrderTotals";
import { cartStyles as styles } from "../styles/cart";
import type { CartScreenProps } from "../types/screens";

export function CartScreen({
  count,
  go,
  items,
  shop,
  subtotal,
  delivery,
  method,
  updateCart,
}: CartScreenProps) {
  return (
    <>
      <PageBack label="Keep shopping" onPress={() => go("Shop")} />
      <PageTitle
        description={
          count ? `${count} ${count === 1 ? "treat" : "treats"} in your bag.` : undefined
        }
        title="Your cart"
      />
      {count ? (
        <>
          {items.map(({ product, quantity }) => (
            <Panel key={product.id}>
              <View style={styles.cartItem}>
                <Image source={productImages[product.id]} style={styles.cartImage} />
                <View style={styles.cartDetails}>
                  <Text style={sharedStyles.productName}>{product.name}</Text>
                  <Text style={sharedStyles.categoryLabel}>
                    {formatCurrency(product.price)} each
                  </Text>
                </View>
              </View>
              <View style={styles.cartControls}>
                <QuantityStepper
                  label={product.name}
                  onChange={(nextQuantity) => updateCart(product.id, nextQuantity)}
                  quantity={quantity}
                />
                <Text style={sharedStyles.productPrice}>
                  {formatCurrency(product.price * quantity)}
                </Text>
              </View>
            </Panel>
          ))}
          <Panel>
            <Text style={sharedStyles.subheading}>Order summary</Text>
            <OrderTotals delivery={delivery} method={method} subtotal={subtotal} />
            <ActionButton
              icon="arrow-forward"
              onPress={() => go("Checkout")}
              title="Continue to checkout"
            />
          </Panel>
        </>
      ) : (
        <EmptyState
          icon="cart-outline"
          message="Find a treat for yourself or pick something to share."
          onBrowse={() => shop()}
          title="Your cart is empty"
        />
      )}
    </>
  );
}
