import type { Metadata } from "next";

export const SITE = {
  name: "CRÈME Coffee & Bakery",
  url: "https://cremecake.vercel.app",
  address: "Radha Rani Palace, Parikrama Marg, near Krishna Balram Tree, Vrindavan 281121, India",
  hours: "Daily, 7:00 AM – 9:00 PM",
  phone: "+91 90847 00147",
  phoneHref: "tel:+919084700147",
  email: "cremevrindavan@gmail.com",
  description:
    "CRÈME Coffee & Bakery in Vrindavan: single-origin coffee, slow-fermented sourdough and artisanal viennoiserie, served daily from 7 AM to 9 PM.",
} as const;

export const NAV = [
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Journal", href: "/about#journal" },
  { label: "Visit", href: "/visit" },
] as const;

export const mapsDirections = "https://www.google.com/maps/search/?api=1&query=Radha+Rani+Palace+Parikrama+Marg+Krishna+Balram+Tree+Vrindavan+281121";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const resolvedTitle = path === "/" ? SITE.name : `${title} | ${SITE.name}`;

  return {
    title: { absolute: resolvedTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: resolvedTitle, description, type: "website", url: path, siteName: SITE.name,
      images: [{
        url: "/images/og-preview-v2.png",
        secureUrl: `${SITE.url}/images/og-preview-v2.png`,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — An Elevated Coffee & Bakery`,
      }],
    },
    twitter: { card: "summary_large_image", title: resolvedTitle, description, images: ["/images/og-preview-v2.png"] },
  };
}

export type Tag = "Vegetarian" | "Vegan" | "Eggless" | "Contains nuts" | "Contains gluten";
export type Category = "Espresso Bar" | "Pour-Overs" | "Botanical Infusions" | "Sourdough & Pastries" | "All-Day Plates";
export interface MenuItem { name: string; desc: string; price: number; category: Category; tags: Tag[] }

export const CATEGORIES: Category[] = ["Espresso Bar", "Pour-Overs", "Botanical Infusions", "Sourdough & Pastries", "All-Day Plates"];

export const MENU: MenuItem[] = [
  { name: "Espresso", desc: "Double shot, cacao and dark caramel.", price: 150, category: "Espresso Bar", tags: ["Vegan"] },
  { name: "Flat White", desc: "Silky microfoam over a ristretto base.", price: 220, category: "Espresso Bar", tags: ["Vegetarian"] },
  { name: "Crème Cortado", desc: "Equal parts espresso and warm milk, finished with vanilla cream.", price: 240, category: "Espresso Bar", tags: ["Vegetarian"] },
  { name: "Oat Milk Latte", desc: "Single-origin espresso with barista oat milk.", price: 260, category: "Espresso Bar", tags: ["Vegan"] },
  { name: "Chemex Pour-Over", desc: "Clean, bright cup from the day's single origin.", price: 320, category: "Pour-Overs", tags: ["Vegan"] },
  { name: "V60 Pour-Over", desc: "Floral and tea-like, brewed to order.", price: 300, category: "Pour-Overs", tags: ["Vegan"] },
  { name: "Cold Brew", desc: "Steeped 18 hours, served over ice.", price: 280, category: "Pour-Overs", tags: ["Vegan"] },
  { name: "Tulsi & Honey Infusion", desc: "Holy basil, wild honey and lemon peel.", price: 240, category: "Botanical Infusions", tags: ["Vegetarian"] },
  { name: "Rose Cardamom Chai", desc: "Assam leaf, green cardamom and dried rose.", price: 220, category: "Botanical Infusions", tags: ["Vegetarian"] },
  { name: "Saffron Kahwa", desc: "Green tea with saffron, almond and cinnamon.", price: 260, category: "Botanical Infusions", tags: ["Vegan", "Contains nuts"] },
  { name: "Butter Croissant", desc: "Laminated for 27 layers, baked each morning.", price: 210, category: "Sourdough & Pastries", tags: ["Vegetarian", "Contains gluten"] },
  { name: "Almond Pain au Chocolat", desc: "Dark chocolate batons and toasted almond cream.", price: 260, category: "Sourdough & Pastries", tags: ["Vegetarian", "Contains nuts", "Contains gluten"] },
  { name: "Country Sourdough Loaf", desc: "48-hour ferment with a blistered crust.", price: 380, category: "Sourdough & Pastries", tags: ["Vegan", "Contains gluten"] },
  { name: "Avocado Sourdough Toast", desc: "Smashed avocado, lemon, chilli flakes, micro greens.", price: 390, category: "All-Day Plates", tags: ["Vegan", "Contains gluten"] },
  { name: "Wild Mushroom Croque", desc: "Gruyère, béchamel and thyme on sourdough.", price: 450, category: "All-Day Plates", tags: ["Vegetarian", "Contains gluten"] },
  { name: "Burrata & Tomato Plate", desc: "Burrata, roasted tomatoes, basil oil, focaccia.", price: 520, category: "All-Day Plates", tags: ["Vegetarian", "Contains gluten"] },
];
