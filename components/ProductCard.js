"use client";

import Link from "next/link";
import { useState } from "react";
import { ICONS } from "./Jewels";
import { formatPrice } from "../lib/products";
import { useCart } from "./cart/CartContext";

export default function ProductCard({ p }) {
  const Icon = ICONS[p.icon];
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div className="text-center relative group">
      <Link href={`/shop/${p.id}`} className="block">
        <div className="relative overflow-hidden aspect-[1/1.16] rounded-[18px] mb-4 flex items-center justify-center bg-[linear-gradient(160deg,var(--bg2),var(--rose-soft))] transition group-hover:-translate-y-[5px] group-hover:shadow-[0_20px_40px_rgba(133,102,38,0.18)]">
          {p.badge && (
            <span
              className={`absolute top-3 left-3 text-[10px] tracking-[1.5px] uppercase px-2.5 py-[5px] rounded-full text-cream z-[2] ${
                p.badgeStyle === "rose" ? "bg-rose" : "bg-goldd"
              }`}
            >
              {p.badge}
            </span>
          )}
          <span className="absolute top-3 right-3.5 text-[18px] text-rose leading-none z-[2]">♡</span>
          {p.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
          ) : Icon ? (
            <Icon className="w-[48%]" />
          ) : null}
        </div>
      </Link>

      <Link href={`/shop/${p.id}`} className="font-serif text-[22px] hover:text-goldd transition">
        {p.name}
      </Link>
      <div className="text-[14px] text-goldd tracking-[1px] mt-[3px]">{formatPrice(p.price)}</div>
      <div className="text-[12px] text-muted mt-1">
        <b className="text-gold">★ {p.rating.toFixed(1)}</b> · {p.reviews} reviews
      </div>

      <button
        onClick={handleAdd}
        className="mt-3 inline-block text-[12px] tracking-[1.5px] uppercase px-5 py-2.5 rounded-full border border-ink/80 hover:bg-ink hover:text-ivory transition"
      >
        {added ? "Added ✓" : "Add to bag"}
      </button>
    </div>
  );
}
