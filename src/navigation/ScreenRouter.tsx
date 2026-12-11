import { EmptyState } from "../shared/components/EmptyState";
import { CartScreen } from "../features/cart/screens/CartScreen";
import { CheckoutScreen } from "../features/cart/screens/CheckoutScreen";
import { ConfirmationScreen } from "../features/orders/screens/ConfirmationScreen";
import { OrdersScreen } from "../features/orders/screens/OrdersScreen";
import { HomeScreen } from "../features/home/screens/HomeScreen";
import { ProductScreen } from "../features/catalog/screens/ProductScreen";
import { ShopScreen } from "../features/catalog/screens/ShopScreen";
import { WishlistScreen } from "../features/catalog/screens/WishlistScreen";
import { ProfileScreen } from "../features/profile/screens/ProfileScreen";
import type { ShoppingStore } from "../features/shopping/types/shopping";

export function ScreenRouter({ store }: { store: ShoppingStore }) {
  switch (store.screen) {
    case "Home":
      return (
        <HomeScreen
          openProduct={store.openProduct}
          saved={store.saved}
          shop={store.shop}
          toggleSave={store.toggleSave}
        />
      );
    case "Shop":
      return (
        <ShopScreen
          category={store.category}
          filtered={store.filtered}
          openProduct={store.openProduct}
          saved={store.saved}
          search={store.search}
          setCategory={store.setCategory}
          setSearch={store.setSearch}
          shop={store.shop}
          toggleSave={store.toggleSave}
        />
      );
    case "Product":
      return (
        <ProductScreen
          cart={store.cart}
          go={store.go}
          productBack={store.productBack}
          quantity={store.quantity}
          saved={store.saved}
          selected={store.selected}
          setQuantity={store.setQuantity}
          toggleSave={store.toggleSave}
          updateCart={store.updateCart}
        />
      );
    case "Wishlist":
      return (
        <WishlistScreen
          openProduct={store.openProduct}
          saved={store.saved}
          shop={store.shop}
          toggleSave={store.toggleSave}
        />
      );
    case "Cart":
      return (
        <CartScreen
          count={store.count}
          delivery={store.delivery}
          go={store.go}
          items={store.items}
          method={store.method}
          shop={store.shop}
          subtotal={store.subtotal}
          updateCart={store.updateCart}
        />
      );
    case "Checkout":
      return (
        <CheckoutScreen
          count={store.count}
          delivery={store.delivery}
          go={store.go}
          items={store.items}
          method={store.method}
          payment={store.payment}
          placeOrder={store.placeOrder}
          profile={store.profile}
          setMethod={store.setMethod}
          setPayment={store.setPayment}
          setProfileField={store.setProfileField}
          shop={store.shop}
          subtotal={store.subtotal}
        />
      );
    case "Confirmation":
      return store.currentOrder ? (
        <ConfirmationScreen
          onOrders={() => store.go("Orders")}
          onShop={() => store.shop()}
          order={store.currentOrder}
        />
      ) : (
        <EmptyState
          icon="receipt-outline"
          message="Place an order to see its confirmation."
          onBrowse={() => store.shop()}
          title="No recent order"
        />
      );
    case "Orders":
      return (
        <OrdersScreen
          orders={store.orders}
          setTracking={store.setTracking}
          shop={store.shop}
          tracking={store.tracking}
        />
      );
    case "Profile":
      return (
        <ProfileScreen
          notice={store.notice}
          profile={store.profile}
          saveProfile={store.saveProfile}
          setProfileField={store.setProfileField}
        />
      );
    default: {
      const unreachableScreen: never = store.screen;
      return unreachableScreen;
    }
  }
}
