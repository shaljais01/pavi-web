# Taking real orders & payments (Razorpay + Supabase)

Your store takes **real online orders** — UPI, cards, and netbanking via Razorpay.

Every order is saved privately in your Supabase database so **you can see and
fulfill it**. The customer only ever sees their own receipt.

> **How money safety works:** the website never trusts the browser for prices.
> When someone checks out, your server looks up each item's price in Supabase,
> recomputes the total, and creates the Razorpay charge itself. A tampered cart
> cannot change what is charged.

---

## One-time setup (≈ 15 minutes)

You can do steps 1–3 **today** in Razorpay **Test mode** — no KYC needed — and
test the whole flow with fake cards. Start KYC in parallel; swap in live keys
when it clears (usually a few days).

### 1. Create the orders table in Supabase
1. Supabase → **SQL Editor** → **New query**.
2. Open `supabase/orders-schema.sql` from this repo, copy all of it, paste, **Run**.
3. Open **Table Editor** → you should see an empty `orders` table.

This table has **no public access** — only your server (using the secret
service-role key) can write to it, and only you can read it in the dashboard.

### 2. Get your keys

**Supabase service-role key**
1. Supabase → **Project Settings → API**.
2. Under *Project API keys*, copy the **`service_role`** key (the secret one).
   ⚠️ This key can read/write everything — treat it like a password.

**Razorpay test keys**
1. Go to **https://razorpay.com** → sign up.
2. Make sure the dashboard is in **Test mode** (toggle, top of the screen).
3. **Settings → API Keys → Generate Test Key**.
4. Copy the **Key Id** (`rzp_test_...`) and **Key Secret**.
   The secret is shown **only once** — save it immediately.

### 3. Add the secrets

In `.env.local` (create it from `.env.example` if needed), add:

```
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
```

Then restart `npm run dev`.

> These three are **server-only**. They have no `NEXT_PUBLIC_` prefix, so they
> never reach the browser, and `.env.local` is gitignored so they're never
> committed. Never paste them into client code or share them.

When you deploy to Netlify, add the **same three** under
*Site settings → Environment variables*, then redeploy.

---

## Test it (in Test mode)

1. Add something to the cart → **Checkout**.
2. Fill in the address → **Pay**.
3. In the Razorpay popup use a **test method**:
   - **UPI (recommended in test mode):** `success@razorpay`.
   - **Card:** `4111 1111 1111 1111`, any future expiry, any CVV, any name.
4. After success you land on the confirmation page.
5. In Supabase → **Table Editor → orders**, the row shows `status = paid` with a
   `razorpay_payment_id`. 🎉

---

## Order statuses

| `status`   | Meaning                                          |
|------------|--------------------------------------------------|
| `created`  | Order started, payment not completed yet         |
| `paid`     | Payment verified — ready to fulfill              |

You fulfill any order that is `paid`. Ignore stray `created`
rows (abandoned online payments).

---

## Going live (after KYC)

1. Complete Razorpay KYC (Account & Settings). This unlocks **Live mode**.
2. In **Live mode**: Settings → API Keys → generate **live** keys (`rzp_live_...`).
3. Replace `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` in `.env.local` **and** in
   Netlify with the live values, then redeploy.
4. Do one small real payment to yourself to confirm, then refund it from the
   Razorpay dashboard.

That's the only change for go-live — the code is identical for test and live.
