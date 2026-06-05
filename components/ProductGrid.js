import { products, formatPrice } from "../lib/products";
import { ICONS } from "./Jewels";

function ProductCard({ p }) {
  const Icon = ICONS[p.icon];
  return (
    <div className="text-center relative group">
      <div className="relative overflow-hidden aspect-[1/1.16] rounded-[18px] mb-4 flex items-center justify-center bg-[linear-gradient(160deg,var(--bg2),var(--rose-soft))] transition group-hover:-translate-y-[5px] group-hover:shadow-[0_20px_40px_rgba(133,102,38,0.18)]">
        {p.badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] tracking-[1.5px] uppercase px-2.5 py-[5px] rounded-full text-cream ${
              p.badgeStyle === "rose" ? "bg-rose" : "bg-goldd"
            }`}
          >
            {p.badge}
          </span>
        )}
        <span className="absolute top-3 right-3.5 text-[18px] text-rose leading-none z-[3]">
          ♡
        </span>
        {Icon ? <Icon className="w-[48%]" /> : null}
      </div>
      <div className="font-serif text-[22px]">{p.name}</div>
      <div className="text-[14px] text-goldd tracking-[1px] mt-[3px]">
        {formatPrice(p.price)}
      </div>
      <div className="text-[12px] text-muted mt-1">
        <b className="text-gold">★ {p.rating.toFixed(1)}</b> · {p.reviews} reviews
      </div>
    </div>
  );
}

export default function ProductGrid() {
  return (
    <section className="px-[7vw] pt-[88px] pb-[84px]">
      <div className="text-center mb-[52px]">
        <p className="eyebrow mb-3.5">Start with one · build your stack</p>
        <h2 className="font-serif text-[48px] font-semibold">The Edit</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[26px]">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
