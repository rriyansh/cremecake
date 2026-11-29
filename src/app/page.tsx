import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import { SITE, mapsDirections, pageMeta } from "@/lib/site";

export const metadata = pageMeta(`${SITE.name} | Coffee & Bakery in Vrindavan`, SITE.description, "/");

const preview = [
  { img: "image3.jpg", name: "Silky Flat White", alt: "Flat white with leaf latte art in a sculptural white cup", text: "Balanced espresso and velvety microfoam, poured to order." },
  { img: "image4.jpg", name: "Butter Croissant", alt: "Golden croissants with cream and blueberries on a flower-shaped plate", text: "Hand-laminated layers, baked each morning before we open." },
  { img: "image5.jpg", name: "Peach & Mint Cooler", alt: "Iced peach and mint infusion in a clear cup", text: "A bright seasonal infusion steeped with fruit and fresh herbs." },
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
        <PlaceholderImage src="/images/image2.jpg" alt="Sunlit sage branches casting shadows on a warm textured wall" aspectRatio="4 / 5" />
      </section>

      <section className="border-y border-sage/25 py-24 md:py-32" aria-labelledby="signature">
        <div className="container-x">
          <Reveal>
            <h2 id="signature" className="font-display text-5xl md:text-6xl">From the counter</h2>
            <p className="font-sub mt-4 max-w-xl">Single-origin coffee and artisanal viennoiserie, made fresh every day.</p>
          </Reveal>
          <div className="mt-16 divide-y divide-sage/25 border-y border-sage/25">
            {preview.map((p, index) => (
              <article key={p.name} className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-20 md:py-20">
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <PlaceholderImage src={`/images/${p.img}`} alt={p.alt} aspectRatio="4 / 3" />
                </div>
                <Reveal className={index % 2 === 1 ? "md:order-1" : ""}>
                  <p className="font-sub text-sm uppercase tracking-[0.18em] opacity-75">Fresh daily</p>
                  <h3 className="font-display mt-4 text-4xl md:text-5xl">{p.name}</h3>
                  <p className="mt-6 max-w-md">{p.text}</p>
                </Reveal>
              </article>
            ))}
          </div>
          <Link href="/menu" className="btn mt-14">See the full menu</Link>
        </div>
      </section>

      <section className="container-x grid gap-12 py-28 md:grid-cols-2 md:items-center" aria-labelledby="space">
        <PlaceholderImage src="/images/image6.jpg" alt="Iced chocolate coffee topped with cream, chocolate and nuts" aspectRatio="1 / 1" className="md:order-1" />
        <Reveal className="md:order-2">
          <h2 id="space" className="font-display text-5xl md:text-6xl">A room to stay in</h2>
          <p className="font-sub mt-6 max-w-lg leading-relaxed">
            Soft light, sage walls and a long communal table. Come for a quiet espresso before the temple bells, or settle in for an afternoon of sourdough and conversation.
          </p>
        </Reveal>
      </section>

      <section className="container-x pb-8" aria-labelledby="hours">
        <div className="border-y border-sage/30 py-10 md:py-14 grid gap-10 md:grid-cols-3">
          <div>
            <h2 id="hours" className="font-display text-4xl">Visit us</h2>
            <p className="font-sub mt-3">{SITE.hours}</p>
          </div>
          <address className="not-italic font-sub leading-relaxed">
            {SITE.address}
            <br /><a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Open in Google Maps</a>
          </address>
          <div className="font-sub space-y-2">
            <p><a href={SITE.phoneHref} className="underline underline-offset-4">{SITE.phone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a></p>
            <Link href="/visit" className="btn mt-3">Reserve a table</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
