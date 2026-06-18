"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/cart/CartContext";
import { formatPrice } from "../../lib/products";
import { saveLastOrder, INDIAN_STATES } from "../../lib/orders";
import { shippingFor } from "../../lib/pricing";

function Field({ label, children, error }) {
  return (
    <label className="block">
      <span className="block text-[12.5px] tracking-[1px] uppercase text-inksoft mb-1.5">{label}</span>
      {children}
      {error && <span className="block text-[12px] text-rose mt-1">{error}</span>}
    </label>
  );
}

const inputCls =
  "w-full px-4 py-3 rounded-[8px] border border-[#e0d4bf] bg-white/70 text-[15px] outline-none focus:border-goldd transition";

export default function CheckoutPage() {
  const { items, subtotal, clear, ready } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "", phone: "", fullName: "", line1: "", line2: "",
    city: "", state: "", pincode: "",
  });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  function validate() {
    const e = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Enter a valid 10-digit mobile number";
    if (!form.fullName.trim()) e.fullName = "Required";
    if (!form.line1.trim()) e.line1 = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.state) e.state = "Select a state";
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = "Enter a valid 6-digit pincode";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function finish(order) {
    saveLastOrder(order);
    clear();
    router.push(`/order-confirmation?id=${order.id}`);
  }

  async function placeOrder(ev) {
    ev.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;
    setError("");
    setPlacing(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, qty: i.qty })),
          address: { ...form },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not place order.");

      // Online payment via Razorpay.
      if (typeof window === "undefined" || !window.Razorpay) {
        throw new Error("Payment is still loading — please try again in a moment.");
      }
      const rzp = new window.Razorpay({
        key: data.keyId,
        order_id: data.razorpayOrderId,
        amount: data.amount,
        currency: data.currency,
        name: "PAVI",
        description: `Order ${data.orderId}`,
        prefill: { name: form.fullName, email: form.email, contact: form.phone },
        theme: { color: "#9b7e2c" },
        handler: async (resp) => {
          try {
            const vr = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: data.orderId,
                razorpay_order_id: resp.razorpay_order_id,
                razorpay_payment_id: resp.razorpay_payment_id,
                razorpay_signature: resp.razorpay_signature,
              }),
            });
            const vd = await vr.json();
            if (!vr.ok) throw new Error(vd.error || "Payment verification failed.");
            finish(data.order);
          } catch (err) {
            setError(err.message);
            setPlacing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setError("Payment cancelled — you can try again.");
            setPlacing(false);
          },
        },
      });
      rzp.on("payment.failed", (resp) => {
        setError(resp?.error?.description || "Payment failed. Please try again.");
        setPlacing(false);
      });
      rzp.open();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setPlacing(false);
    }
  }

  if (ready && items.length === 0) {
    return (
      <main className="px-[7vw] py-[120px] text-center min-h-[50vh]">
        <p className="eyebrow mb-3">Checkout</p>
        <h1 className="font-serif text-[44px] font-semibold mb-4">Your bag is empty</h1>
        <p className="text-inksoft mb-8">Add something lovely before checking out.</p>
        <Link href="/shop" className="inline-block bg-ink text-ivory px-[36px] py-[16px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-goldd transition">
          Shop the edit
        </Link>
      </main>
    );
  }

  return (
    <main className="px-[7vw] py-[56px] min-h-[60vh]">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className="text-center mb-[44px]">
        <p className="eyebrow mb-3">Checkout</p>
        <h1 className="font-serif text-[46px] font-semibold">Almost yours</h1>
      </div>

      <form onSubmit={placeOrder} className="grid lg:grid-cols-[1.5fr_1fr] gap-[48px] max-w-site mx-auto items-start">
        {/* form */}
        <div className="space-y-7">
          <section>
            <h2 className="font-serif text-[24px] font-semibold mb-4">Contact</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Email" error={errors.email}>
                <input type="email" className={inputCls} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" />
              </Field>
              <Field label="Mobile number" error={errors.phone}>
                <input type="tel" className={inputCls} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="10-digit mobile" />
              </Field>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-[24px] font-semibold mb-4">Shipping address</h2>
            <div className="space-y-4">
              <Field label="Full name" error={errors.fullName}>
                <input className={inputCls} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
              </Field>
              <Field label="Address" error={errors.line1}>
                <input className={inputCls} value={form.line1} onChange={(e) => set("line1", e.target.value)} placeholder="House no., street" />
              </Field>
              <Field label="Apartment, landmark (optional)">
                <input className={inputCls} value={form.line2} onChange={(e) => set("line2", e.target.value)} />
              </Field>
              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="City" error={errors.city}>
                  <input className={inputCls} value={form.city} onChange={(e) => set("city", e.target.value)} />
                </Field>
                <Field label="State" error={errors.state}>
                  <select className={inputCls} value={form.state} onChange={(e) => set("state", e.target.value)}>
                    <option value="">Select…</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Pincode" error={errors.pincode}>
                  <input className={inputCls} value={form.pincode} onChange={(e) => set("pincode", e.target.value)} placeholder="6-digit" />
                </Field>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-[24px] font-semibold mb-4">Payment</h2>
            <div className="flex items-start gap-3 p-4 rounded-[10px] border border-goldd bg-sand">
              <span>
                <span className="block font-medium">Pay online — UPI · Cards · NetBanking</span>
                <span className="block text-[13px] text-inksoft">Secure payment via Razorpay. You&rsquo;ll complete payment on the next step.</span>
              </span>
            </div>
          </section>
        </div>

        {/* summary */}
        <div className="bg-sand rounded-[16px] p-7 h-fit lg:sticky lg:top-28">
          <h2 className="font-serif text-[24px] font-semibold mb-5">Your order</h2>
          <div className="space-y-2 mb-4">
            {items.map((it) => (
              <div key={it.id} className="flex justify-between text-[14.5px]">
                <span className="text-inksoft">{it.name} <span className="text-muted">× {it.qty}</span></span>
                <span>{formatPrice(it.price * it.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#e0d4bf] pt-4 space-y-2">
            <div className="flex justify-between text-[15px]"><span className="text-inksoft">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-[15px]"><span className="text-inksoft">Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
            <div className="flex justify-between text-[18px] font-serif pt-2"><span>Total</span><span className="text-goldd">{formatPrice(total)}</span></div>
          </div>

          {error && (
            <p className="mt-4 text-[13px] text-rose bg-rose/10 rounded-[8px] px-3 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={placing}
            className="mt-6 w-full bg-ink text-ivory px-8 py-[16px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-goldd transition disabled:opacity-60"
          >
            {placing ? "Processing…" : `Pay ${formatPrice(total)}`}
          </button>
          <p className="text-[12px] text-muted text-center mt-3">365-day anti-tarnish promise · Free shipping over ₹999</p>
        </div>
      </form>
    </main>
  );
}
