"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { CATEGORIES } from "../lib/products";

export default function ShopCatalog({ products }) {
  const [active, setActive] = useState("All");

  // Show only categories that have products, in the canonical CATEGORIES order.
  // Any product whose category isn't in the canonical list is appended after.
  const categories = useMemo(() => {
    const present = new Set(products.map((p) => p.category).filter(Boolean));
    const ordered = CATEGORIES.filter((c) => present.has(c));
    const extras = [...present].filter((c) => !CATEGORIES.includes(c));
    return ["All", ...ordered, ...extras];
  }, [products]);

  const visible =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <>
      {categories.length > 2 && (
        <div className="flex flex-wrap justify-center gap-2.5 mb-[44px]">
          {categories.map((c) => {
            const on = c === active;
            return (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`text-[12px] tracking-[1.5px] uppercase px-5 py-2.5 rounded-full border transition ${
                  on
                    ? "bg-ink text-ivory border-ink"
                    : "border-ink/30 text-inksoft hover:border-ink/80 hover:text-ink"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-[26px] gap-y-[48px] max-w-site mx-auto">
        {visible.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="text-center text-inksoft mt-12">
          Nothing here yet — check back soon.
        </p>
      )}
    </>
  );
}
