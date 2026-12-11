import { Image, Text, View } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { PageBack } from "../../../shared/components/PageBack";
import { PageTitle } from "../../../shared/components/PageTitle";
import { QuantityStepper } from "../../../shared/components/QuantityStepper";
import { sharedStyles } from "../../../shared/styles/components";
import { formatCurrency } from "../../../shared/utils/formatCurrency";
import { productImages } from "../images";
import { productStyles as styles } from "../styles/product";
import type { ProductScreenProps } from "../types/screens";

export function ProductScreen({
  cart,
  go,
  productBack,
  quantity,
  saved,
  selected,
  setQuantity,
  toggleSave,
  updateCart,
}: ProductScreenProps) {
  const isSaved = saved.includes(selected.id);

  return (
    <>
      <PageBack label="Back" onPress={() => go(productBack)} />
      <Image source={productImages[selected.id]} style={styles.detailImage} />
      <PageTitle
        description={selected.description}
        eyebrow={selected.category.toUpperCase()}
        title={selected.name}
      />
      <Text style={styles.detailPrice}>
        {formatCurrency(selected.price)}{" "}
        <Text style={sharedStyles.bodyText}>/ {selected.unit}</Text>
      </Text>
      <View style={styles.detailActions}>
        <QuantityStepper label={selected.name} min={1} onChange={setQuantity} quantity={quantity} />
        <ActionButton
          onPress={() => toggleSave(selected.id)}
          secondary
          title={isSaved ? "♥ Saved" : "♡ Save"}
        />
      </View>
      <ActionButton
        onPress={() => {
          updateCart(selected.id, (cart[selected.id] ?? 0) + quantity);
          go("Cart");
        }}
        title={`Add to cart · ${formatCurrency(selected.price * quantity)}`}
      />
    </>
  );
}
