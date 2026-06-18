"use client";

import Link from "next/link";
import { useCart } from "../../components/cart/CartContext";
import { ICONS } from "../../components/Jewels";
import { formatPrice } from "../../lib/products";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal, ready } = useCart();

  if (ready && items.length === 0) {
    return (
      <main className="px-[7vw] py-[120px] text-center min-h-[50vh]">
        <p className="eyebrow mb-3">Your bag</p>
        <h1 className="font-serif text-[44px] font-semibold mb-4">Your bag is empty</h1>
        <p className="text-inksoft mb-8">Let&rsquo;s find something that keeps up with you.</p>
        <Link
          href="/shop"
          className="inline-block bg-ink text-ivory px-[36px] py-[16px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-goldd transition"
        >
          Shop the edit
        </Link>
      </main>
    );
  }

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 49;
  const total = subtotal + shipping;

  return (
    <main className="px-[7vw] py-[64px] min-h-[50vh]">
      <div className="text-center mb-[48px]">
        <p className="eyebrow mb-3">Your bag</p>
        <h1 className="font-serif text-[48px] font-semibold">Shopping bag</h1>
      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-[48px] max-w-site mx-auto">
        {/* items */}
        <div className="divide-y divide-[#ece2d4] border-y border-[#ece2d4]">
          {items.map((it) => {
            const Icon = ICONS[it.icon];
            return (
              <div key={it.id} className="flex items-center gap-5 py-6">
                <Link
                  href={`/shop/${it.id}`}
                  className="shrink-0 w-[88px] h-[88px] rounded-[14px] bg-[linear-gradient(160deg,var(--bg2),var(--rose-soft))] flex items-center justify-center"
                >
                  {Icon ? <Icon className="w-[52%]" /> : null}
                </Link>

                <div className="flex-1">
                  <Link href={`/shop/${it.id}`} className="font-serif text-[21px] hover:text-goldd">
                    {it.name}
                  </Link>
                  <div className="text-[13px] text-goldd tracking-[1px] mt-1">
                    {formatPrice(it.price)}
                  </div>
                  <button
                    onClick={() => removeItem(it.id)}
                    className="text-[12px] tracking-[1px] uppercase text-muted hover:text-rose mt-2"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex items-center border border-ink/25 rounded-full">
                  <button onClick={() => (it.qty <= 1 ? removeItem(it.id) : updateQty(it.id, it.qty - 1))} className="px-3 py-1.5 text-lg leading-none hover:text-goldd" aria-label="Decrease">−</button>
                  <span className="w-7 text-center text-[14px]">{it.qty}</span>
                  <button onClick={() => updateQty(it.id, it.qty + 1)} className="px-3 py-1.5 text-lg leading-none hover:text-goldd" aria-label="Increase">+</button>
                </div>

                <div className="w-[80px] text-right font-serif text-[18px]">
                  {formatPrice(it.price * it.qty)}
                </div>
              </div>
            );
          })}
        </div>

        {/* summary */}
        <div className="bg-sand rounded-[16px] p-7 h-fit">
          <h2 className="font-serif text-[26px] font-semibold mb-5">Order summary</h2>
          <div className="flex justify-between text-[15px] mb-3">
            <span className="text-inksoft">Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-[15px] mb-3">
            <span className="text-inksoft">Shipping</span>
            <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
          {shipping > 0 && (
            <p className="text-[12.5px] text-muted mb-3">
              Add {formatPrice(999 - subtotal)} more for free shipping.
            </p>
          )}
          <div className="flex justify-between text-[18px] font-serif border-t border-[#e0d4bf] pt-4 mt-2">
            <span>Total</span>
            <span className="text-goldd">{formatPrice(total)}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 block text-center bg-ink text-ivory px-8 py-[16px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-goldd transition"
          >
            Proceed to checkout
          </Link>
          <Link href="/shop" className="mt-4 block text-center text-[13px] tracking-[1.5px] uppercase text-inksoft hover:text-goldd">
            Continue shopping
          </Link>

          <div className="mt-6 text-[12.5px] text-muted space-y-1.5">
            <p>✓ 365-day anti-tarnish promise</p>
            <p>✓ Secure checkout · UPI · Cards · NetBanking</p>
          </div>
        </div>
      </div>
    </main>
  );
}
