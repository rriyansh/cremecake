import Link from "next/link";
import { SITE, NAV, mapsDirections } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-sage text-on-sage mt-24">
      <div className="container-x grid gap-12 py-16 md:grid-cols-3">
        <div>
          <p className="font-script text-5xl">CRÈME</p>
          <p className="font-display text-xl mt-2">Coffee &amp; Bakery</p>
        </div>
        <address className="not-italic font-sub text-sm leading-relaxed space-y-2">
          <p>{SITE.address}</p>
          <p><a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Open in Google Maps</a></p>
          <p>{SITE.hours}</p>
          <p><a href={SITE.phoneHref} className="underline underline-offset-4">{SITE.phone}</a></p>
          <p><a href={`mailto:${SITE.email}`} className="underline underline-offset-4">{SITE.email}</a></p>
        </address>
        <nav aria-label="Footer" className="font-sub text-sm space-y-2">
          {NAV.map((n) => <p key={n.label}><Link href={n.href}>{n.label}</Link></p>)}
          <p><Link href="/privacy-policy">Privacy Policy</Link></p>
          <p><Link href="/terms-of-service">Terms of Service</Link></p>
        </nav>
      </div>
      <p className="font-sub text-xs text-center pb-8 opacity-80">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
    </footer>
  );
}
