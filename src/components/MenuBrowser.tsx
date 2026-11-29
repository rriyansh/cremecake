"use client";

import { useState } from "react";
import PlaceholderImage from "./PlaceholderImage";
import Reveal from "./Reveal";
import { CATEGORIES, MENU, type Category } from "@/lib/site";

const categoryImages: Record<Category, { src: string; alt: string }> = {
  "Espresso Bar": {
    src: "/images/image3.jpg",
    alt: "Flat white with delicate leaf latte art",
  },
  "Pour-Overs": {
    src: "/images/image9.jpg",
    alt: "Pour-over coffee brewing through a paper filter",
  },
  "Botanical Infusions": {
    src: "/images/image5.jpg",
    alt: "Iced peach and mint botanical infusion",
  },
  "Sourdough & Pastries": {
    src: "/images/image4.jpg",
    alt: "Fresh butter croissants with cream and blueberries",
  },
  "All-Day Plates": {
    src: "/images/image10.jpg",
    alt: "Toasted sourdough with butter and berry preserve",
  },
};

export default function MenuBrowser() {
  const [active, setActive] = useState<Category | "All">("All");
  const filters: (Category | "All")[] = ["All", ...CATEGORIES];
  const categories = active === "All" ? CATEGORIES : [active];

  return (
    <div>
      <div role="tablist" aria-label="Menu categories" className="mb-14 flex flex-wrap gap-3 md:mb-20">
        {filters.map((filter) => (
          <button
            key={filter}
            role="tab"
            aria-selected={active === filter}
            onClick={() => setActive(filter)}
            className={`rounded-full border border-sage px-5 py-2 text-sm transition-colors ${
              active === filter ? "bg-sage text-on-sage" : "hover:bg-tint"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="divide-y divide-sage/25 border-y border-sage/25">
        {categories.map((category) => {
          const categoryIndex = CATEGORIES.indexOf(category);
          const reverse = categoryIndex % 2 === 1;
          const image = categoryImages[category];
          const items = MENU.filter((item) => item.category === category);

          return (
            <section
              key={category}
              aria-labelledby={`menu-${categoryIndex}`}
              className="grid items-start gap-10 py-14 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-20 md:py-24"
            >
              <div className={reverse ? "md:order-2" : ""}>
                <PlaceholderImage src={image.src} alt={image.alt} aspectRatio="4 / 5" />
              </div>

              <Reveal className={reverse ? "md:order-1" : ""}>
                <h2 id={`menu-${categoryIndex}`} className="font-display text-4xl md:text-5xl">
                  {category}
                </h2>
                <ul className="mt-8 divide-y divide-sage/20 border-t border-sage/20">
                  {items.map((item) => (
                    <li key={item.name} className="py-6">
                      <div className="flex items-baseline justify-between gap-6">
                        <h3 className="font-display text-2xl">{item.name}</h3>
                        <span className="shrink-0 font-medium">₹{item.price}</span>
                      </div>
                      <p className="mt-2 max-w-xl">{item.desc}</p>
                      <p className="mt-3 text-sm opacity-75">{item.tags.join(" · ")}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          );
        })}
      </div>
    </div>
  );
}
