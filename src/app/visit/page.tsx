import Header from "@/components/Header";
import PlaceholderImage from "@/components/PlaceholderImage";
import ReservationForm from "@/components/ReservationForm";
import { SITE, mapsDirections, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Visit", "Find CRÈME Coffee & Bakery on Parikrama Marg, Vrindavan. Open daily 7 AM to 9 PM. Reserve a table or get directions.", "/visit");

export default function Visit() {
  return (
    <>
      <Header />
      <main className="container-x pt-10">
        <h1 className="font-script text-6xl md:text-8xl leading-[1.02] rise">Visit us</h1>
        <div className="grid gap-14 mt-14 md:grid-cols-2">
          <section aria-labelledby="find">
            <h2 id="find" className="font-display text-4xl">Find us</h2>
            <address className="not-italic font-sub mt-5 leading-relaxed space-y-2">
              <p>{SITE.address}</p>
              <p>{SITE.hours}</p>
              <p><a href={SITE.phoneHref} className="underline underline-offset-4">{SITE.phone}</a></p>
              <p><a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a></p>
            </address>
            <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn mt-6">Get directions</a>
            {/* Replace this block with a Google Maps iframe embed (see README checklist) */}
            <div id="map-container" className="mt-8 border border-sage rounded-[16px] overflow-hidden">
              <PlaceholderImage src="/images/image11.svg" alt="Map placeholder for CRÈME location" label="Image 11" aspectRatio="4 / 3" />
            </div>
          </section>
          <section aria-labelledby="reserve">
            <h2 id="reserve" className="font-display text-4xl mb-6">Reserve a table</h2>
            <ReservationForm />
          </section>
        </div>
      </main>
    </>
  );
}
