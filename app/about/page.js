import Link from "next/link";
import Image from "next/image";
import Butterfly from "../../components/Butterfly";
import AnnounceBar from "../../components/AnnounceBar";
import Nav from "../../components/Nav";
import TrustBadges from "../../components/TrustBadges";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Our Story",
  description:
    "Why PAVI exists — pure 18k gold plated stainless steel jewellery made by someone who wanted jewelry that could keep up with real life.",
};

const values = [
  {
    title: "Pure on skin",
    body: "18k gold plated stainless steel. Hypoallergenic, nickel-safe, and it never turns your skin green.",
  },
  {
    title: "Pure in design",
    body: "Clean, minimal, versatile pieces that go from laptop to dinner. Nothing fussy, nothing you have to baby.",
  },
  {
    title: "Pure in price",
    body: "Honest pricing. Great quality shouldn't mean luxury markups — it should just mean great quality.",
  },
];

export default function AboutPage() {
  return (
    <>
      <AnnounceBar />
      <Nav />
      <main>
        {/* Hero */}
        <section className="text-center px-[7vw] pt-[80px] pb-[64px]">
          <p className="eyebrow mb-5">Our Story</p>
          <h1 className="font-serif text-[52px] md:text-[68px] font-semibold leading-[1.05] max-w-[820px] mx-auto">
            PAVI means{" "}
            <em className="shine font-script not-italic inline-block text-[1.15em] leading-[1.4] pt-[0.1em] pb-[0.3em] pl-[0.32em] -ml-[0.18em]">
              pure.
            </em>
          </h1>
          <p className="text-[18.5px] text-inksoft max-w-[600px] mx-auto mt-6">
            Pure on your skin, pure in design, pure in what it costs you. Jewelry
            for the woman building her life &mdash; and buying her own along the
            way.
          </p>
        </section>

        {/* Founder letter */}
        <section className="grid lg:grid-cols-[1fr_1fr] gap-[50px] items-center px-[7vw] pb-[40px]">
          <div className="relative w-full max-w-[300px] mx-auto">
            <div className="relative aspect-[2/3] rounded-[18px] overflow-hidden bg-sand shadow-[0_18px_44px_rgba(133,102,38,0.18)]">
              <Image
                src="/founder.png"
                alt="The founder of PAVI"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-[center_28%]"
                priority
              />
            </div>
            <span className="absolute -top-5 -right-5 w-14 rotate-[14deg] z-[2]">
              <Butterfly className="w-full flutter" />
            </span>
            <span className="absolute -bottom-4 -left-5 w-11 -rotate-[12deg] z-[2]">
              <Butterfly className="w-full flutter" style={{ animationDelay: "1.6s" }} />
            </span>
          </div>
          <div>
            <h2 className="font-serif text-[38px] font-medium leading-[1.18] mb-6">
              I just wanted jewelry that could keep up with my life.
            </h2>
            <p className="text-[16.5px] text-inksoft mb-4">
              I never set out to start a jewelry brand. I set out to solve my own
              problem.
            </p>
            <p className="text-[16.5px] text-inksoft mb-4">
              I&rsquo;m a software engineer. Between back-to-back meetings, gym
              sessions, and late laptop nights, I kept buying jewelry that
              tarnished, turned my skin green, or sat in a drawer because it felt
              too precious to risk.
            </p>
            <p className="text-[16.5px] text-inksoft mb-4">
              So I made the thing I wished existed &mdash; pure 18k gold plated stainless
              steel pieces you put on once and forget about. Clean, minimal, made
              to be worn every single day, through everything.
            </p>
            <div className="font-script text-[42px] text-goldd mt-2 leading-none">
              with love, PAVI
            </div>
          </div>
        </section>

        {/* The three purities */}
        <section className="px-[7vw] py-[80px]">
          <div className="text-center mb-[52px]">
            <p className="eyebrow mb-3.5">✦ What pure means to us</p>
            <h2 className="font-serif text-[44px] font-semibold">
              Three kinds of pure
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-sand rounded-[16px] px-8 py-[42px] text-center"
              >
                <h3 className="font-serif text-[26px] font-medium mb-3">
                  {v.title}
                </h3>
                <p className="text-[15px] text-inksoft leading-[1.7]">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The Promise CTA */}
        <section className="relative overflow-hidden text-center px-[7vw] py-[88px] text-featink bg-[linear-gradient(135deg,var(--feat1),var(--feat2))]">
          <h2 className="font-serif text-[40px] md:text-[50px] font-semibold leading-[1.1] max-w-[720px] mx-auto mb-5">
            Built to be worn. Backed for a year.
          </h2>
          <p className="text-[17px] max-w-[560px] mx-auto mb-8 text-[#6a5824]">
            Every PAVI piece comes with our 365-day anti-tarnish promise. If it
            ever tarnishes, we&rsquo;ll replace it.
          </p>
          <Link
            href="/"
            className="inline-block bg-ink text-feat1 px-[38px] py-[17px] text-[13px] tracking-[2px] uppercase rounded-full hover:bg-anchord transition"
          >
            Shop the edit
          </Link>
        </section>

        <TrustBadges />
      </main>
      <Footer />
    </>
  );
}
