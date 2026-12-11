import { Image, Pressable, Text, View } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { Panel } from "../../../shared/components/Panel";
import { sharedStyles } from "../../../shared/styles/components";
import { ProductGrid } from "../../catalog/components/ProductGrid";
import { categories, products } from "../../catalog/constants";
import { heroImage } from "../../catalog/images";
import type { HomeScreenProps } from "../types/home";
import { homeCopy } from "../constants";
import { homeStyles as styles } from "../styles/home";

export function HomeScreen({ shop, openProduct, toggleSave, saved }: HomeScreenProps) {
  return (
    <>
      <View style={styles.hero}>
        <Image source={heroImage} style={styles.heroImage} />
        <View style={styles.heroTint} />
        <Text style={sharedStyles.eyebrow}>{homeCopy.eyebrow}</Text>
        <Text style={styles.heroTitle}>
          {homeCopy.titleFirstLine}
          {"\n"}
          <Text style={styles.heroItalic}>{homeCopy.titleSecondLine}</Text>
        </Text>
        <Text style={styles.heroBody}>{homeCopy.description}</Text>
        <ActionButton onPress={() => shop()} title="Shop the bakehouse  →" />
      </View>
      <Text style={styles.sectionHeading}>Shop by category</Text>
      <View style={styles.categoryGrid}>
        {categories.map((name, index) => (
          <Pressable
            accessibilityRole="button"
            key={name}
            onPress={() => shop(name)}
            style={[styles.categoryCard, index === 0 && styles.categoryCardActive]}
          >
            <Text style={styles.categoryCardText}>{name}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={sharedStyles.eyebrow}>FROM THE BAKEHOUSE</Text>
          <Text style={styles.sectionHeading}>Bestsellers</Text>
        </View>
        <Pressable onPress={() => shop()}>
          <Text style={styles.linkText}>View all →</Text>
        </Pressable>
      </View>
      <ProductGrid
        onOpen={openProduct}
        onSave={toggleSave}
        products={products.slice(0, 4)}
        saved={saved}
      />
      <Panel>
        <Text style={sharedStyles.subheading}>{homeCopy.giftTitle}</Text>
        <Text style={sharedStyles.bodyText}>{homeCopy.giftDescription}</Text>
        <ActionButton onPress={() => shop("Gift boxes")} title="Shop gift boxes" />
      </Panel>
    </>
  );
}
