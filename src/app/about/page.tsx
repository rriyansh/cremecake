import Header from "@/components/Header";
import PlaceholderImage from "@/components/PlaceholderImage";
import Reveal from "@/components/Reveal";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("About", "The story behind CRÈME: small-batch roasting, slow-fermented sourdough and unhurried hospitality in Vrindavan.", "/about");

export default function About() {
  return (
    <>
      <Header />
      <main>
        <section className="container-x pt-10 pb-20 max-w-4xl">
          <h1 className="font-script text-6xl md:text-8xl leading-[1.02] rise">Our story</h1>
          <p className="font-display text-2xl md:text-3xl mt-8 leading-snug rise" style={{ animationDelay: ".2s" }}>
            We opened CRÈME to give Vrindavan a place for good coffee and good bread, made carefully and served slowly.
          </p>
        </section>

        <section className="container-x grid gap-12 py-12 md:grid-cols-2 md:items-center" aria-labelledby="roast">
          <PlaceholderImage src="/images/image7.svg" alt="Green coffee beans in the roaster" label="Image 7" aspectRatio="4 / 5" />
          <Reveal>
            <h2 id="roast" className="font-display text-4xl md:text-5xl">Roasting for sweetness</h2>
            <p className="font-sub mt-6 leading-relaxed">We buy single-origin lots from small Indian estates and roast them lightly in small batches, aiming for cacao, jaggery and stone fruit rather than smoke. Every roast is cupped before it reaches the bar.</p>
            <p className="font-sub mt-4 leading-relaxed">Brew recipes are written down, weighed and timed, so the cup you love on Tuesday tastes the same on Saturday.</p>
          </Reveal>
        </section>

        <section className="container-x grid gap-12 py-20 md:grid-cols-2 md:items-center" aria-labelledby="bake">
          <Reveal className="md:order-1">
            <h2 id="bake" className="font-display text-4xl md:text-5xl">Bread that takes its time</h2>
            <p className="font-sub mt-6 leading-relaxed">Our sourdough starter is fed twice a day. Dough rests for up to 48 hours, croissants are laminated by hand overnight, and everything is baked the morning it is sold.</p>
          </Reveal>
          <PlaceholderImage src="/images/image8.svg" alt="Baker scoring a sourdough loaf" label="Image 8" aspectRatio="4 / 5" className="md:order-2" />
        </section>

        <section className="container-x max-w-3xl py-12" aria-labelledby="slow">
          <h2 id="slow" className="font-script text-5xl md:text-6xl">Slow living, Vrindavan style</h2>
          <p className="font-sub mt-6 leading-relaxed">Here, mornings begin with bells and evenings end with lamps along the Parikrama. We keep the pace to match: no rushed tables, and a menu that respects a vegetarian town.</p>
        </section>

        <section id="journal" className="container-x max-w-3xl py-12" aria-labelledby="journal-h">
          <h2 id="journal-h" className="font-display text-4xl">Journal</h2>
          <p className="font-sub mt-4 leading-relaxed">Notes on new roasts, seasonal bakes and the people behind the counter will be published here soon.</p>
        </section>
      </main>
    </>
  );
}
