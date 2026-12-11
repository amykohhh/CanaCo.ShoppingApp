import { EmptyState } from "../../../shared/components/EmptyState";
import { PageTitle } from "../../../shared/components/PageTitle";
import { heartIcons } from "../../../shared/icons";
import { ProductGrid } from "../components/ProductGrid";
import { products } from "../constants";
import type { WishlistScreenProps } from "../types/screens";

export function WishlistScreen({ openProduct, saved, shop, toggleSave }: WishlistScreenProps) {
  const savedProducts = products.filter((product) => saved.includes(product.id));

  return (
    <>
      <PageTitle
        description="Save something sweet for later."
        eyebrow="YOUR FAVOURITES"
        title="Wishlist"
      />
      {savedProducts.length ? (
        <ProductGrid
          onOpen={openProduct}
          onSave={toggleSave}
          products={savedProducts}
          saved={saved}
        />
      ) : (
        <EmptyState
          icon={heartIcons.outline}
          message="Tap the heart on any treat to save it here."
          onBrowse={() => shop()}
          title="No favourites yet"
        />
      )}
    </>
  );
}
