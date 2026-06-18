import { getProducts } from "../../lib/products";
import ShopCatalog from "../../components/ShopCatalog";

export const metadata = {
  title: "Shop",
  description:
    "Shop PAVI — 18k gold plated stainless steel jewellery. Waterproof, tarnish-free, hypoallergenic. Hoops, pendants, rings, chains, studs & bracelets.",
};

// Re-fetch from Supabase at most once a minute, so dashboard edits show up
// without a redeploy.
export const revalidate = 60;

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <main className="px-[7vw] pt-[64px] pb-[90px]">
      <div className="text-center mb-[56px]">
        <p className="eyebrow mb-3.5">Start with one · build your stack</p>
        <h1 className="font-serif text-[52px] md:text-[60px] font-semibold">The Edit</h1>
        <p className="text-[16.5px] text-inksoft max-w-[560px] mx-auto mt-4">
          Pure 18k gold plated stainless steel. Waterproof, tarnish-free, and kind
          to skin — made to be worn every single day.
        </p>
      </div>

      <ShopCatalog products={products} />
    </main>
  );
}
