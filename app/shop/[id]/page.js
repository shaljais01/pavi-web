import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts, getProduct, relatedProducts, formatPrice } from "../../../lib/products";
import ProductBuy from "../../../components/ProductBuy";
import ProductCard from "../../../components/ProductCard";
import ProductGallery from "../../../components/ProductGallery";

// Re-fetch from Supabase at most once a minute (dashboard edits show up without
// a redeploy). New products added later still render on-demand (dynamicParams).
export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const p = await getProduct(params.id);
  if (!p) return { title: "Product" };
  return {
    title: p.name,
    description: `${p.name} — ${p.blurb} 18k gold plated stainless steel, waterproof & anti-tarnish.`,
  };
}

export default async function ProductPage({ params }) {
  const p = await getProduct(params.id);
  if (!p) notFound();

  const related = await relatedProducts(p.id, 4);

  return (
    <main className="px-[7vw] pt-[40px] pb-[90px]">
      <nav className="text-[12.5px] tracking-[1px] uppercase text-muted mb-8">
        <Link href="/shop" className="hover:text-goldd">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{p.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-[56px] items-start">
        {/* image */}
        <ProductGallery
          images={p.images}
          icon={p.icon}
          name={p.name}
          badge={p.badge}
          badgeStyle={p.badgeStyle}
        />

        {/* info */}
        <div>
          <p className="eyebrow mb-3">{p.tier}</p>
          <h1 className="font-serif text-[46px] font-semibold leading-[1.05]">{p.name}</h1>
          <div className="flex items-center gap-3 mt-3 text-[14px]">
            <span className="text-gold tracking-[2px]">★★★★★</span>
            <span className="text-muted">{p.rating.toFixed(1)} · {p.reviews} reviews</span>
          </div>
          <div className="text-[26px] text-goldd font-serif mt-4">{formatPrice(p.price)}</div>

          <p className="text-[16.5px] text-inksoft mt-5 max-w-[480px]">{p.description}</p>

          <ProductBuy product={p} />

          <ul className="mt-9 border-t border-[#ece2d4] pt-7 space-y-3">
            {p.details.map((d) => (
              <li key={d} className="flex items-start gap-3 text-[15px] text-ink">
                <span className="text-goldd mt-[2px]">✦</span> {d}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-inksoft">
            <span>✓ Free shipping over ₹999</span>
            <span>✓ 365-day anti-tarnish promise</span>
            <span>✓ Secure online payment</span>
          </div>
        </div>
      </div>

      {/* related */}
      <section className="mt-[100px]">
        <div className="text-center mb-[44px]">
          <p className="eyebrow mb-3">Complete the stack</p>
          <h2 className="font-serif text-[40px] font-semibold">You may also love</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[26px]">
          {related.map((r) => (
            <ProductCard key={r.id} p={r} />
          ))}
        </div>
      </section>
    </main>
  );
}
