"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./cart/CartContext";
import { formatPrice } from "../lib/products";

export default function ProductBuy({ product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="mt-8">
      <div className="flex items-center gap-4 mb-5">
        <span className="text-[13px] tracking-[1.5px] uppercase text-inksoft">Qty</span>
        <div className="flex items-center border border-ink/25 rounded-full">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-2 text-lg leading-none hover:text-goldd"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-[15px]">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="px-4 py-2 text-lg leading-none hover:text-goldd"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={handleAdd}
          className="bg-ink text-ivory px-[40px] py-[16px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-goldd transition shadow-[0_10px_24px_rgba(36,31,26,0.18)]"
        >
          {added ? "Added to bag ✓" : `Add to bag — ${formatPrice(product.price * qty)}`}
        </button>
        <Link
          href="/cart"
          className="text-[13px] tracking-[2px] uppercase border-b-[1.5px] border-gold pb-[3px]"
        >
          View bag →
        </Link>
      </div>
    </div>
  );
}
