import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import PurePromise from "../components/PurePromise";
import ProductGrid from "../components/ProductGrid";
import Reviews from "../components/Reviews";
import FounderNote from "../components/FounderNote";
import TrustBadges from "../components/TrustBadges";
import Newsletter from "../components/Newsletter";
import ButterflyField from "../components/ButterflyField";

// Keep the homepage product grid in sync with Supabase (re-fetch ≤ 1/min).
export const revalidate = 60;

export default function Home() {
  return (
    <main className="relative">
      <ButterflyField />
      <Hero />
      <TrustStrip />
      <PurePromise />
      <ProductGrid />
      <Reviews />
      <FounderNote />
      <TrustBadges />
      <Newsletter />
    </main>
  );
}
