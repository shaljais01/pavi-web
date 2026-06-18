import { NextResponse } from "next/server";
import crypto from "crypto";
import { supabaseAdmin } from "../../../../lib/supabase/admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Verify a Razorpay payment and mark the order paid.
// Razorpay signs `${order_id}|${payment_id}` with the key secret (HMAC-SHA256).
// We recompute it server-side and compare in constant time. We never trust the
// browser's claim that payment succeeded.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const {
    orderId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = body || {};

  if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret || !supabaseAdmin) {
    return NextResponse.json({ error: "Payment verification unavailable." }, { status: 503 });
  }

  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  const a = Buffer.from(expected);
  const b = Buffer.from(razorpay_signature);
  const valid = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!valid) {
    console.warn("[verify] signature mismatch for order", orderId);
    return NextResponse.json({ error: "Payment could not be verified." }, { status: 400 });
  }

  // Mark paid — only if this order is the one tied to that Razorpay order id.
  const { data, error } = await supabaseAdmin
    .from("orders")
    .update({ status: "paid", razorpay_payment_id })
    .eq("id", orderId)
    .eq("razorpay_order_id", razorpay_order_id)
    .select()
    .single();

  if (error || !data) {
    console.error("[verify] DB update failed:", error?.message);
    return NextResponse.json({ error: "Could not finalise order." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
