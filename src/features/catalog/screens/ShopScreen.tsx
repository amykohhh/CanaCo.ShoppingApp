import { Pressable, ScrollView, Text, TextInput } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { PageTitle } from "../../../shared/components/PageTitle";
import { Panel } from "../../../shared/components/Panel";
import { sharedStyles } from "../../../shared/styles/components";
import { ProductGrid } from "../components/ProductGrid";
import { categories } from "../constants";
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
      <ScrollView
        contentContainerStyle={styles.chipRow}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {categories.map((name) => (
          <Pressable
            accessibilityRole="button"
            key={name}
            onPress={() => setCategory(name)}
            style={[styles.chip, category === name && styles.activeChip]}
          >
            <Text style={[styles.chipText, category === name && styles.activeChipText]}>
              {name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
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
