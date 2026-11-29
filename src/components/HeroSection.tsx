import Link from "next/link";
import Header from "./Header";
import PlaceholderImage from "./PlaceholderImage";

export default function HeroSection() {
  return (
    <section className="bg-sage p-[var(--frame-pad)]" aria-label="Introduction">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[clamp(16px,2vw,30px)] bg-ivory [container-type:inline-size]">
        <Header inHero />

        <p className="rise pointer-events-none absolute left-[13cqw] top-[12.5cqw] z-10 font-script text-[4.1cqw] leading-none">An Elevated</p>

        <h1 className="pointer-events-none absolute inset-0 font-display leading-[.86] tracking-[-0.04em] whitespace-nowrap">
          <span className="rise absolute right-[4.5cqw] top-[15.5cqw] z-40 text-[13.4cqw]" style={{ animationDelay: ".15s" }}>Coffee</span>
          <span className="rise absolute left-[6.5cqw] top-[30.5cqw] z-[5] font-script text-[13.1cqw]" style={{ animationDelay: ".3s" }}>&amp; Bakery</span>
        </h1>

        {/* focal image: static wrapper, z-20 between line 1 (z-40) and line 2 (z-5) */}
        <div className="pointer-events-none absolute right-[6.5cqw] top-[16.2cqw] z-20 w-[34cqw] mix-blend-multiply">
          <PlaceholderImage
            src="/images/image1.png"
            alt="Coffee splashing from a takeaway cup with roasted beans"
            aspectRatio="1 / 1"
            contain
            priority
            imageClassName="mix-blend-multiply drop-shadow-[0_1.8cqw_2cqw_rgba(70,84,66,0.13)]"
          />
        </div>

        <svg aria-hidden className="pointer-events-none absolute bottom-0 left-0 z-[25] h-[58%] w-full" viewBox="0 0 1400 1000" preserveAspectRatio="none" fill="none" stroke="#789575">
          <ellipse cx="395" cy="850" rx="230" ry="120" transform="rotate(-14 395 850)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          <path d="M 620 900 C 900 980, 1150 830, 1400 660" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="rise absolute left-[5.2cqw] top-[42.2cqw] z-30 w-[30cqw]" style={{ animationDelay: ".6s" }}>
          <h2 className="mb-[.7cqw] font-display text-[1.9cqw] font-semibold">Artisanal Roasts</h2>
          <p className="font-sub text-[1.28cqw] leading-[1.48]">
            Notes of cacao and honey<br />slow roasted in small<br />batches, baked beside them.
          </p>
        </div>

        <Link href="/menu" aria-label="Order now"
          className="absolute bottom-[4.5cqw] left-[54cqw] z-[35] w-[12.5cqw] rotate-[14deg]">
          <svg viewBox="0 0 200 200" className="w-full h-auto block" aria-hidden>
            <path fill="#789575" d="M100,2 L138,34.2 L184.9,51 L176,100 L184.9,149 L138,165.8 L100,198 L62,165.8 L15.1,149 L24,100 L15.1,51 L62,34.2 Z" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center px-[16%] text-center font-script text-[2.25cqw] leading-[1.05] text-on-sage -rotate-[4deg]">Order<br />now</span>
        </Link>
      </div>
    </section>
  );
}
