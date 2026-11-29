import Link from "next/link";
import { NAV } from "@/lib/site";

export default function Header({ inHero = false }: { inHero?: boolean }) {
  return (
    <header className={`relative z-50 flex items-center justify-between ${inHero ? "px-[3.4cqw] py-[2.4cqw]" : "container-x py-6"}`}>
      <Link href="/" className={`font-script tracking-tight ${inHero ? "text-[clamp(1rem,2.8cqw,2.25rem)]" : "text-[clamp(26px,2.4vw,36px)]"}`}>CRÈME</Link>
      <nav aria-label="Primary" className={`flex items-center font-medium ${inHero ? "gap-[clamp(4px,2cqw,34px)] text-[clamp(7px,1.15cqw,15px)]" : "gap-[clamp(14px,2.6vw,44px)] text-[clamp(12px,1.05vw,15px)]"}`}>
        {NAV.map((n) => (
          <Link key={n.label} href={n.href} className={`${inHero ? "inline" : "hidden sm:inline"} hover:opacity-70 transition-opacity`}>{n.label}</Link>
        ))}
        <Link href="/menu" className={`btn whitespace-nowrap ${inHero ? "!px-[2cqw] !py-[.7cqw]" : "!py-2 !px-[clamp(18px,2vw,34px)]"}`}>Order Now</Link>
      </nav>
    </header>
  );
}
