import { NextResponse } from "next/server";
import { getProducts } from "../../../lib/products";
import { computeTotals } from "../../../lib/pricing";
import { makeOrderId } from "../../../lib/orders";
import { supabaseAdmin } from "../../../lib/supabase/admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Create an order. The server is authoritative for prices: it looks each item
// up in Supabase and ignores any price/amount sent by the browser, so a
// tampered cart can never change what is charged.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { items: rawItems, address } = body || {};

  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  }
  if (!address || !address.email || !address.phone || !address.fullName) {
    return NextResponse.json({ error: "Missing delivery details." }, { status: 400 });
  }

  if (!supabaseAdmin) {
    return NextResponse.json(
      { error: "Orders aren't configured yet. Please try again later." },
      { status: 503 }
    );
  }

  // Build authoritative line items from the catalog (server-trusted prices).
  const catalog = await getProducts();
  const byId = new Map(catalog.map((p) => [p.id, p]));
  const items = [];
  for (const raw of rawItems) {
    const product = byId.get(raw?.id);
    const qty = Math.max(1, Math.floor(Number(raw?.qty) || 0));
    if (!product) {
      return NextResponse.json(
        { error: `An item is no longer available.` },
        { status: 400 }
      );
    }
    items.push({ id: product.id, name: product.name, price: product.price, qty });
  }

  const { subtotal, shipping, total } = computeTotals(items);
  const orderId = makeOrderId();

  const order = {
    id: orderId,
    date: new Date().toISOString(),
    items,
    subtotal,
    shipping,
    total,
    payment: "Online (Razorpay)",
    address,
  };

  // Create the Razorpay order first so we can store its id alongside ours.
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: "Online payment isn't available right now." },
      { status: 503 }
    );
  }

  let razorpayOrder = null;
  try {
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " + Buffer.from(`${keyId}:${keySecret}`).toString("base64"),
      },
      body: JSON.stringify({
        amount: total * 100, // paise
        currency: "INR",
        receipt: orderId,
        notes: { orderId },
      }),
    });
    if (!res.ok) {
      const detail = await res.text();
      console.error("[orders] Razorpay create failed:", res.status, detail);
      return NextResponse.json(
        { error: "Could not start payment. Please try again." },
        { status: 502 }
      );
    }
    razorpayOrder = await res.json();
  } catch (e) {
    console.error("[orders] Razorpay error:", e);
    return NextResponse.json(
      { error: "Could not start payment. Please try again." },
      { status: 502 }
    );
  }

  // Persist the order (pending). Service role bypasses RLS.
  const { error: dbError } = await supabaseAdmin.from("orders").insert({
    id: orderId,
    status: "created",
    payment_method: "online",
    razorpay_order_id: razorpayOrder.id,
    customer_name: address.fullName,
    email: address.email,
    phone: address.phone,
    address,
    items,
    subtotal,
    shipping,
    total,
    currency: "INR",
  });

  if (dbError) {
    console.error("[orders] DB insert failed:", dbError.message);
    return NextResponse.json(
      { error: "Could not place order. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    orderId,
    order,
    keyId,
    razorpayOrderId: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
  });
}
