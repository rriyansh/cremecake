import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import { SITE, mapsDirections, pageMeta } from "@/lib/site";

export const metadata = pageMeta(`${SITE.name} | Coffee & Bakery in Vrindavan`, SITE.description, "/");

const preview = [
  { img: "image3.svg", n: 3, name: "Single-Origin Pour-Over", text: "Brewed to order from small-lot beans, roasted for sweetness." },
  { img: "image4.svg", n: 4, name: "Butter Croissant", text: "Twenty-seven layers, baked each morning before we open." },
  { img: "image5.svg", n: 5, name: "Country Sourdough", text: "Forty-eight hours of fermentation, finished in a hot oven." },
];

export default function Home() {
  return (
    <main>
      <HeroSection />

      <section className="container-x grid gap-12 py-28 md:grid-cols-2 md:items-center" aria-labelledby="philosophy">
        <Reveal>
          <h2 id="philosophy" className="font-script text-5xl md:text-7xl leading-[1.05]">Slow mornings, honest craft</h2>
          <p className="font-sub mt-8 max-w-lg leading-relaxed">
            Vrindavan moves to the rhythm of the day: prayers at dawn, long walks along the Parikrama, evenings that unfold unhurried. CRÈME was built to sit inside that rhythm. We roast in small batches, ferment our dough for two days and serve every cup without hurry.
          </p>
          <Link href="/about" className="btn-ghost mt-8">Read our story</Link>
        </Reveal>
        <PlaceholderImage src="/images/image2.svg" alt="Baker shaping dough at CRÈME" label="Image 2" aspectRatio="4 / 5" />
      </section>

      <section className="bg-tint py-24" aria-labelledby="signature">
        <div className="container-x">
          <Reveal>
            <h2 id="signature" className="font-display text-5xl md:text-6xl">From the counter</h2>
            <p className="font-sub mt-4 max-w-xl">Single-origin coffee and artisanal viennoiserie, made fresh every day.</p>
          </Reveal>
          <div className="grid gap-10 mt-14 md:grid-cols-3">
            {preview.map((p) => (
              <article key={p.name}>
                <PlaceholderImage src={`/images/${p.img}`} alt={p.name} label={`Image ${p.n}`} aspectRatio="4 / 5" />
                <h3 className="font-display text-2xl mt-5">{p.name}</h3>
                <p className="font-sub text-sm mt-2">{p.text}</p>
              </article>
            ))}
          </div>
          <Link href="/menu" className="btn mt-14">See the full menu</Link>
        </div>
      </section>

      <section className="container-x grid gap-12 py-28 md:grid-cols-2 md:items-center" aria-labelledby="space">
        <PlaceholderImage src="/images/image6.svg" alt="The CRÈME dining room" label="Image 6" aspectRatio="1 / 1" className="md:order-1" />
        <Reveal className="md:order-2">
          <h2 id="space" className="font-display text-5xl md:text-6xl">A room to stay in</h2>
          <p className="font-sub mt-6 max-w-lg leading-relaxed">
            Soft light, sage walls and a long communal table. Come for a quiet espresso before the temple bells, or settle in for an afternoon of sourdough and conversation.
          </p>
        </Reveal>
      </section>

      <section className="container-x pb-8" aria-labelledby="hours">
        <div className="border border-sage rounded-[24px] p-8 md:p-14 grid gap-10 md:grid-cols-3">
          <div>
            <h2 id="hours" className="font-display text-4xl">Visit us</h2>
            <p className="font-sub text-sm mt-3">{SITE.hours}</p>
          </div>
          <address className="not-italic font-sub text-sm leading-relaxed">
            {SITE.address}
            <br /><a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Get directions</a>
          </address>
          <div className="font-sub text-sm space-y-2">
            <p><a href={SITE.phoneHref} className="underline underline-offset-4">{SITE.phone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a></p>
            <Link href="/visit" className="btn mt-3">Reserve a table</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
