import Header from "@/components/Header";
import MenuBrowser from "@/components/MenuBrowser";
import PlaceholderImage from "@/components/PlaceholderImage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Menu", "Espresso, pour-overs, botanical infusions, sourdough, pastries and all-day plates at CRÈME Coffee & Bakery. Prices in INR.", "/menu");

export default function MenuPage() {
  return (
    <>
      <Header />
      <main>
        <section className="container-x pt-10 grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <h1 className="font-script text-6xl md:text-8xl leading-[1.02] rise">The menu</h1>
            <p className="font-sub mt-6 max-w-lg">Everything is vegetarian. Prices are in Indian rupees. Tell us about allergies when you order.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <PlaceholderImage src="/images/image9.jpg" alt="Hand-brewed pour-over coffee dripping through a paper filter" aspectRatio="4 / 5" />
            <PlaceholderImage src="/images/image10.jpg" alt="Toasted sourdough served with butter and berry preserve" aspectRatio="4 / 5" />
          </div>
        </section>
        <section className="container-x py-20" aria-label="Menu items"><MenuBrowser /></section>
      </main>
    </>
  );
}
