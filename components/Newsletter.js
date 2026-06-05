"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    if (!email) return;
    // TODO: wire to email provider (Mailchimp / Klaviyo / Brevo) before launch.
    setDone(true);
  }

  return (
    <section className="text-center px-[7vw] py-20 text-featink bg-[linear-gradient(135deg,var(--feat1),var(--feat2))]">
      <h2 className="font-serif text-[42px] font-semibold mb-3">
        Be the first to wear it.
      </h2>
      <p className="mb-7 text-[#6a5824]">
        Join the list for early access, new drops, and a little something on your
        first order.
      </p>
      {done ? (
        <p className="font-serif italic text-[22px]">
          You&rsquo;re on the list — welcome to PAVI ♡
        </p>
      ) : (
        <form
          onSubmit={onSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-[440px] mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-[18px] py-[15px] border border-featink bg-white/50 text-featink rounded-[3px] text-[14px] placeholder:text-[#8a7430] outline-none"
          />
          <button
            type="submit"
            className="bg-ink text-feat1 px-7 py-[15px] text-[12.5px] tracking-[1.5px] uppercase rounded-full font-medium cursor-pointer hover:bg-anchord transition"
          >
            Get 10% off
          </button>
        </form>
      )}
    </section>
  );
}
