import AnnounceBar from "../components/AnnounceBar";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import PurePromise from "../components/PurePromise";
import ProductGrid from "../components/ProductGrid";
import Reviews from "../components/Reviews";
import FounderNote from "../components/FounderNote";
import TrustBadges from "../components/TrustBadges";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import ButterflyField from "../components/ButterflyField";

export default function Home() {
  return (
    <>
      <AnnounceBar />
      <Nav />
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
      <Footer />
    </>
  );
}
