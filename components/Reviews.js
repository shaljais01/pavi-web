// NOTE: placeholder testimonials — replace with REAL customer reviews before launch.
const reviews = [
  {
    quote:
      "I wear my hoops to the gym, in the shower, everywhere — six months in and they still look brand new.",
    who: "Ananya R.",
    city: "Bengaluru",
  },
  {
    quote:
      "Finally jewelry that doesn’t turn my skin green. The gold tone looks way more expensive than the price.",
    who: "Priya M.",
    city: "Mumbai",
  },
  {
    quote:
      "Bought one ring, came back for the whole stack. Packaging felt like a luxury brand.",
    who: "Sneha K.",
    city: "Pune",
  },
];

export default function Reviews() {
  return (
    <section className="bg-sand px-[7vw] py-[88px]">
      <div className="text-center mb-[52px]">
        <p className="eyebrow mb-3.5">Loved &amp; worn daily</p>
        <h2 className="font-serif text-[44px] font-semibold">
          Why women keep coming back
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div
            key={r.who}
            className="bg-ivory border border-[#e9dfd0] rounded-[14px] px-7 py-[30px]"
          >
            <div className="text-gold tracking-[2px] mb-3.5">★★★★★</div>
            <p className="font-serif italic text-[20px] leading-[1.5] text-ink mb-[18px]">
              &ldquo;{r.quote}&rdquo;
            </p>
            <div className="text-[13px] tracking-[1px] uppercase text-muted">
              <b className="text-ink">{r.who}</b> · {r.city}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
