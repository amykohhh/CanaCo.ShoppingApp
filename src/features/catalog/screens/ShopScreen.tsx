import { Text, TextInput } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { sharedStyles } from "../../../shared/styles/components";
import { CategoryGrid } from "../components/CategoryGrid";
import { ProductGrid } from "../components/ProductGrid";
import { shopStyles as styles } from "../styles/shop";
import type { ShopScreenProps } from "../types/screens";

export function ShopScreen({
  category,
  filtered,
  openProduct,
  saved,
  search,
  setCategory,
  setSearch,
  shop,
  toggleSave,
}: ShopScreenProps) {
  return (
    <>
      <PageTitle
        description="Discover our small-batch bakes, Japanese teas and gifts."
        eyebrow="THE BAKEHOUSE"
        title="Shop"
      />
      <TextInput
        accessibilityLabel="Search products"
        onChangeText={setSearch}
        placeholder="Search cookies, cakes, matcha..."
        placeholderTextColor="#7B8382"
        style={sharedStyles.input}
        value={search}
      />
      <CategoryGrid activeCategory={category} onSelect={setCategory} />
      <Text style={styles.resultsText}>
        {filtered.length} {filtered.length === 1 ? "treat" : "treats"}
      </Text>
      {filtered.length ? (
        <ProductGrid onOpen={openProduct} onSave={toggleSave} products={filtered} saved={saved} />
      ) : (
        <Panel>
          <Text style={sharedStyles.bodyText}>No treats match your search.</Text>
          <ActionButton onPress={() => shop()} secondary title="Clear search and filters" />
        </Panel>
      )}
    </>
  );
}
