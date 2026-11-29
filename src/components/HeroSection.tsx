import Link from "next/link";
import Header from "./Header";
import PlaceholderImage from "./PlaceholderImage";

export default function HeroSection() {
  return (
    <section className="bg-sage p-[var(--frame-pad)]" aria-label="Introduction">
      <div className="relative min-h-[calc(100vh-2*var(--frame-pad))] min-h-[calc(100svh-2*var(--frame-pad))] overflow-hidden rounded-[clamp(16px,2vw,30px)] bg-ivory">
        {/* dotted paper texture */}
        <div aria-hidden className="absolute inset-0 pointer-events-none opacity-20"
          style={{ backgroundImage: "radial-gradient(#789575 1.2px, transparent 1.3px)", backgroundSize: "34px 34px" }} />

        <Header inHero />

        <div className="relative z-10 px-[clamp(28px,3.4vw,56px)] py-[clamp(10px,2.6vw,50px)] pointer-events-none">
          <p className="rise font-script z-10 text-[clamp(30px,3.6vw,56px)] leading-none ml-[clamp(20px,9vw,150px)] mt-[clamp(10px,2.5vh,40px)]">An Elevated</p>
          <h1 className="font-display text-[clamp(60px,11.4vw,185px)] leading-[.92] tracking-[-2px] md:whitespace-nowrap">
            <span className="rise relative z-40 block text-right pr-[clamp(0px,4vw,80px)]" style={{ animationDelay: ".15s" }}>Coffee</span>
            <span className="rise font-script relative z-[5] block mt-[clamp(6px,1.2vh,18px)] pl-[clamp(0px,4.5vw,90px)]" style={{ animationDelay: ".3s" }}>&amp; Bakery</span>
          </h1>
        </div>

        {/* focal image: static wrapper, z-20 between line 1 (z-40) and line 2 (z-5) */}
        <div className="absolute z-20 right-[clamp(-34px,2vw,40px)] top-[clamp(92px,13vh,168px)] w-[clamp(250px,34vw,560px)] pointer-events-none">
          <PlaceholderImage
            src="/images/image1.png"
            alt="Coffee splashing from a takeaway cup with roasted beans"
            aspectRatio="1 / 1"
            contain
            priority
            imageClassName="drop-shadow-[0_24px_28px_rgba(70,84,66,0.16)]"
          />
        </div>

        <svg aria-hidden className="absolute z-[25] left-0 bottom-0 w-full h-[72%] pointer-events-none" viewBox="0 0 1400 1000" preserveAspectRatio="none" fill="none" stroke="#789575">
          <ellipse cx="380" cy="780" rx="255" ry="175" transform="rotate(-14 380 780)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          <path d="M 620 900 C 900 980, 1150 830, 1400 660" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="rise absolute z-30 left-[clamp(28px,5.2vw,90px)] bottom-[clamp(60px,17vh,210px)]" style={{ animationDelay: ".6s" }}>
          <h2 className="font-display text-[clamp(20px,1.9vw,28px)] font-semibold mb-3">Artisanal Roasts</h2>
          <p className="font-sub text-[clamp(14px,1.35vw,21px)] leading-[1.55]">
            Notes of cacao and honey<br />slow roasted in small<br />batches, baked beside them.
          </p>
        </div>

        <Link href="/menu" aria-label="Order now"
          className="absolute z-[35] left-[clamp(200px,33vw,540px)] bottom-[clamp(30px,12vh,150px)] w-[clamp(100px,12.5vw,200px)] rotate-[14deg]">
          <svg viewBox="0 0 200 200" className="w-full h-auto block" aria-hidden>
            <path fill="#789575" d="M100,2 L138,34.2 L184.9,51 L176,100 L184.9,149 L138,165.8 L100,198 L62,165.8 L15.1,149 L24,100 L15.1,51 L62,34.2 Z" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-center px-[16%] font-script text-[clamp(18px,2.3vw,36px)] leading-[1.05] text-on-sage -rotate-[4deg]">Order<br />now</span>
        </Link>
      </div>
    </section>
  );
}
