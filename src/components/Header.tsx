import Link from "next/link";
import { NAV } from "@/lib/site";

export default function Header({ inHero = false }: { inHero?: boolean }) {
  return (
    <header className={`relative z-30 flex items-center justify-between ${inHero ? "px-[clamp(28px,3.4vw,56px)] py-[clamp(18px,2.4vw,40px)]" : "container-x py-6"}`}>
      <Link href="/" className="font-script text-[clamp(26px,2.4vw,36px)] tracking-tight">CRÈME</Link>
      <nav aria-label="Primary" className="flex items-center gap-[clamp(14px,2.6vw,44px)] text-[clamp(12px,1.05vw,15px)] font-medium">
        {NAV.map((n) => (
          <Link key={n.label} href={n.href} className="hidden sm:inline hover:opacity-70 transition-opacity">{n.label}</Link>
        ))}
        <Link href="/menu" className="btn !py-2 !px-[clamp(18px,2vw,34px)]">Order Now</Link>
      </nav>
    </header>
  );
}
