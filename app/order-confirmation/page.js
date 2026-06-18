"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getLastOrder } from "../../lib/orders";
import { formatPrice } from "../../lib/products";
import Butterfly from "../../components/Butterfly";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState(undefined); // undefined = loading

  useEffect(() => {
    setOrder(getLastOrder());
  }, []);

  if (order === undefined) {
    return <main className="px-[7vw] py-[120px] min-h-[50vh]" />;
  }

  if (!order) {
    return (
      <main className="px-[7vw] py-[120px] text-center min-h-[50vh]">
        <h1 className="font-serif text-[40px] font-semibold mb-4">No recent order found</h1>
        <p className="text-inksoft mb-8">Looks like there&rsquo;s nothing to show here yet.</p>
        <Link href="/shop" className="inline-block bg-ink text-ivory px-[36px] py-[16px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-goldd transition">
          Shop the edit
        </Link>
      </main>
    );
  }

  const a = order.address;

  return (
    <main className="px-[7vw] py-[64px] min-h-[60vh] max-w-[720px] mx-auto">
      {/* celebratory header */}
      <div className="relative text-center mb-10">
        <span className="absolute -top-2 left-[18%] w-10 rotate-[14deg]"><Butterfly className="w-full flutter" /></span>
        <span className="absolute top-2 right-[18%] w-8 -rotate-[12deg]"><Butterfly className="w-full flutter" style={{ animationDelay: "1.4s" }} /></span>
        <div className="text-[40px] mb-2">🎉</div>
        <p className="eyebrow mb-3">Order confirmed</p>
        <h1 className="font-serif text-[44px] font-semibold leading-tight">Thank you{a.fullName ? `, ${a.fullName.split(" ")[0]}` : ""}!</h1>
        <p className="text-inksoft mt-3">
          Your PAVI order is in. We&rsquo;ll send updates to <b className="text-ink">{a.email || "your email"}</b>.
        </p>
        <p className="mt-4 inline-block bg-sand rounded-full px-5 py-2 text-[14px] tracking-[1px]">
          Order <b className="text-goldd">{order.id}</b>
        </p>
      </div>

      {/* summary */}
      <div className="bg-sand rounded-[16px] p-7 mb-6">
        <h2 className="font-serif text-[22px] font-semibold mb-4">Order summary</h2>
        <div className="space-y-2 mb-4">
          {order.items.map((it) => (
            <div key={it.id} className="flex justify-between text-[15px]">
              <span className="text-inksoft">{it.name} <span className="text-muted">× {it.qty}</span></span>
              <span>{formatPrice(it.price * it.qty)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-[#e0d4bf] pt-4 space-y-2">
          <div className="flex justify-between text-[15px]"><span className="text-inksoft">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
          <div className="flex justify-between text-[15px]"><span className="text-inksoft">Shipping</span><span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span></div>
          <div className="flex justify-between text-[18px] font-serif pt-2"><span>Total</span><span className="text-goldd">{formatPrice(order.total)}</span></div>
        </div>
        <p className="text-[13px] text-inksoft mt-4">Payment: <b className="text-ink">{order.payment}</b></p>
      </div>

      {/* shipping + next */}
      <div className="grid sm:grid-cols-2 gap-6 mb-10">
        <div className="border border-[#ece2d4] rounded-[14px] p-6">
          <h3 className="font-serif text-[19px] font-semibold mb-2">Shipping to</h3>
          <p className="text-[14.5px] text-inksoft leading-relaxed">
            {a.fullName}<br />
            {a.line1}{a.line2 ? `, ${a.line2}` : ""}<br />
            {a.city}, {a.state} {a.pincode}<br />
            {a.phone}
          </p>
        </div>
        <div className="border border-[#ece2d4] rounded-[14px] p-6">
          <h3 className="font-serif text-[19px] font-semibold mb-2">What&rsquo;s next</h3>
          <ul className="text-[14.5px] text-inksoft space-y-1.5">
            <li>✦ We&rsquo;ll pack your order with care</li>
            <li>✦ Estimated delivery: 5–7 business days</li>
            <li>✦ Your payment was received successfully</li>
          </ul>
        </div>
      </div>

      <div className="text-center">
        <Link href="/shop" className="inline-block bg-ink text-ivory px-[36px] py-[16px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-goldd transition">
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
