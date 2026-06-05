import Image from "next/image";
import Butterfly from "./Butterfly";

export default function FounderNote() {
  return (
    <section className="grid lg:grid-cols-[0.9fr_1.1fr] gap-[50px] items-center px-[7vw] py-[90px]">
      <div className="relative w-full max-w-[290px] mx-auto">
        <div className="relative aspect-[2/3] rounded-[18px] overflow-hidden bg-sand shadow-[0_18px_44px_rgba(133,102,38,0.18)]">
          <Image
            src="/founder.png"
            alt="The founder of PAVI"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-[center_28%]"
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
        <p className="eyebrow mb-[18px]">Why I built PAVI</p>
        <h2 className="font-serif text-[42px] font-medium leading-[1.15] mb-5">
          I just wanted jewelry that could keep up with my life.
        </h2>
        <p className="text-[16.5px] text-inksoft mb-4 max-w-[520px]">
          I&rsquo;m a software engineer &mdash; my days run on back-to-back
          meetings, gym sessions, and late laptop nights. I kept buying jewelry
          that tarnished, turned my skin green, or sat in a drawer because it felt
          too precious to risk.
        </p>
        <p className="text-[16.5px] text-inksoft mb-4 max-w-[520px]">
          So I made the thing I wished existed &mdash; pure 18k gold plated stainless steel you put on
          once and forget about. PAVI means <em>pure</em>: pure on your skin,
          pure in design, pure in what it costs you.
        </p>
        <div className="font-script text-[42px] text-goldd mt-2 leading-none">
          with love, PAVI
        </div>
      </div>
    </section>
  );
}
