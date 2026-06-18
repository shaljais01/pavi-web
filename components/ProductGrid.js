import Link from "next/link";
import { getProducts } from "../lib/products";
import ProductCard from "./ProductCard";

export default async function ProductGrid() {
  const products = await getProducts();
  return (
    <section className="px-[7vw] pt-[88px] pb-[84px]">
      <div className="text-center mb-[52px]">
        <p className="eyebrow mb-3.5">Start with one · build your stack</p>
        <h2 className="font-serif text-[48px] font-semibold">The Edit</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[26px]">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
      <div className="text-center mt-[52px]">
        <Link
          href="/shop"
          className="inline-block border border-ink/80 px-[34px] py-[15px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-ink hover:text-ivory transition"
        >
          Shop all
        </Link>
      </div>
    </section>
  );
}
