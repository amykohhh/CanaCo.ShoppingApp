import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Pressable, Text, View } from "react-native";
import { ActionButton } from "../../../shared/components/ActionButton";
import { Panel } from "../../../shared/components/Panel";
import { sharedStyles } from "../../../shared/styles/components";
import { colors } from "../../../shared/styles/theme";
import { ProductGrid } from "../../catalog/components/ProductGrid";
import { CategoryGrid } from "../../catalog/components/CategoryGrid";
import { products } from "../../catalog/constants";
import { heroImage } from "../../catalog/images";
import type { HomeScreenProps } from "../types/home";
import { homeCopy } from "../constants";
import { homeHeroBackground, homeStyles as styles } from "../styles/home";

export function HomeScreen({ shop, openProduct, toggleSave, saved }: HomeScreenProps) {
  return (
    <>
      <View style={styles.hero}>
        <Image source={heroImage} style={styles.heroImage} />
        <LinearGradient
          colors={[homeHeroBackground, "rgba(240,230,209,0)"]}
          locations={[0, 0.4]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          pointerEvents="none"
          style={styles.heroVerticalFade}
        />
        <View style={styles.heroEyebrow}>
          <Ionicons name="flower-outline" size={17} color={colors.deep} />
          <Text style={sharedStyles.eyebrow}>{homeCopy.eyebrow}</Text>
        </View>
        <Text style={styles.heroTitle}>
          {homeCopy.titleFirstLine}
          {"\n"}
          <Text style={styles.heroItalic}>{homeCopy.titleSecondLine}</Text>
        </Text>
        <Text style={styles.heroBody}>{homeCopy.description}</Text>
        <ActionButton
          icon="arrow-forward"
          onPress={() => shop()}
          style={styles.heroButton}
          title="Shop the bakehouse"
        />
      </View>
      <CategoryGrid activeCategory="All treats" onSelect={shop} />
      <View style={styles.sectionHeader}>
        <View>
          <Text style={sharedStyles.eyebrow}>FROM THE BAKEHOUSE</Text>
          <Text style={[styles.sectionHeading, sharedStyles.heading]}>Bestsellers</Text>
        </View>
        <Pressable onPress={() => shop()} style={styles.linkButton}>
          <Text style={styles.linkText}>View all</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.deep} />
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
