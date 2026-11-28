"use client";
import { useState } from "react";
import { CATEGORIES, MENU, type Category } from "@/lib/site";

export default function MenuBrowser() {
  const [active, setActive] = useState<Category | "All">("All");
  const items = active === "All" ? MENU : MENU.filter((m) => m.category === active);
  const filters: (Category | "All")[] = ["All", ...CATEGORIES];
  return (
    <div>
      <div role="tablist" aria-label="Menu categories" className="flex flex-wrap gap-3 mb-12">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={active === f} onClick={() => setActive(f)}
            className={`rounded-full border border-sage px-5 py-2 text-sm font-sub transition-colors ${active === f ? "bg-sage text-on-sage" : "hover:bg-tint"}`}>
            {f}
          </button>
        ))}
      </div>
      <ul className="grid gap-x-16 gap-y-8 md:grid-cols-2">
        {items.map((m) => (
          <li key={m.name} className="border-b border-sage/30 pb-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl">{m.name}</h3>
              <span className="font-sub font-medium">₹{m.price}</span>
            </div>
            <p className="font-sub text-sm mt-1">{m.desc}</p>
            <p className="font-sub text-xs mt-3 flex flex-wrap gap-2">
              {m.tags.map((t) => <span key={t} className="rounded-full bg-tint px-3 py-1">{t}</span>)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
