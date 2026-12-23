import type { Product } from "@/types/product";
import type { HeroSlideData } from "@/components/home/HeroCarousel";
import type { CategoryItem } from "@/components/home/CategoryGrid";
import type { Testimonial } from "@/components/home/Testimonials";

// Everything in this file is placeholder content. Phase 4 replaces it
// with data fetched from the Express/MongoDB API.

export const HERO_SLIDES: HeroSlideData[] = [
  { id: "hero-bangles", eyebrow: "New Collection", title: "Bangles Collection", description: "Gold charm bangles and diamond tennis bangles, chic and stylish.", ctaLabel: "Shop Now", ctaHref: "/collections/bangles", imageLabel: "Bangles collection hero photo" },
  { id: "hero-earrings", eyebrow: "Festive Edit", title: "Earrings for Every Occasion", description: "From everyday studs to statement jhumkas for the festive season.", ctaLabel: "Shop Now", ctaHref: "/collections/earrings", imageLabel: "Earrings collection hero photo" },
  { id: "hero-necklaces", eyebrow: "Bridal Edit", title: "Necklaces for the Big Day", description: "Layered and statement necklaces designed for weddings and celebrations.", ctaLabel: "Shop Now", ctaHref: "/collections/necklaces", imageLabel: "Necklaces collection hero photo" },
  { id: "hero-rings", eyebrow: "Everyday Edit", title: "Rings You'll Reach for Daily", description: "Minimal bands and stackable rings for everyday elegance.", ctaLabel: "Shop Now", ctaHref: "/collections/rings", imageLabel: "Rings collection hero photo" },
  { id: "hero-bracelets", eyebrow: "New In", title: "Bracelets, Reimagined", description: "Contemporary chain and cuff bracelets for daily wear.", ctaLabel: "Shop Now", ctaHref: "/collections/bracelets", imageLabel: "Bracelets collection hero photo" },
  { id: "hero-chains", eyebrow: "Classic Edit", title: "Chains with Character", description: "Everyday chains and layering pieces, handcrafted to last.", ctaLabel: "Shop Now", ctaHref: "/collections/chains", imageLabel: "Chains collection hero photo" },
];

export const CATEGORIES: CategoryItem[] = [
  { slug: "earrings", name: "Earrings", imageLabel: "Earrings category photo" },
  { slug: "rings", name: "Rings", imageLabel: "Rings category photo" },
  { slug: "necklaces", name: "Necklaces", imageLabel: "Necklaces category photo" },
  { slug: "bracelets", name: "Bracelets", imageLabel: "Bracelets category photo" },
  { slug: "bangles", name: "Bangles", imageLabel: "Bangles category photo" },
  { slug: "chains", name: "Chains", imageLabel: "Chains category photo" },
];

// Single source of truth for every product. New Arrivals / Bestsellers /
// category pages / search / filters are all just views over this array —
// add a product once here and it shows up everywhere it qualifies.
export const ALL_PRODUCTS: Product[] = [
  {
    id: "p1", slug: "crescent-jhumka", name: "Crescent Jhumka Earrings", price: 1299,
    category: "earrings", badges: ["New Arrival"], imageLabel: "Crescent jhumka earrings",
    description: "Lightweight jhumkas with a crescent silhouette and a soft antique finish — dressy enough for a festive evening, comfortable enough to wear all day.",
    images: ["Crescent jhumka earrings — front", "Crescent jhumka earrings — side", "Crescent jhumka earrings — worn"],
    variants: [{ name: "Finish", options: [{ label: "Antique Gold" }, { label: "Rose Gold", priceDelta: 100 }, { label: "Oxidised Silver", priceDelta: -100 }] }],
    colours: ["Gold", "Rose Gold"], styles: ["Traditional"], occasions: ["Festive", "Gifting"],
  },
  { id: "p2", slug: "layered-choker", name: "Layered Pearl Choker", price: 2199, compareAtPrice: 2599, category: "necklaces", badges: ["New Arrival"], imageLabel: "Layered pearl choker", colours: ["Pearl White", "Gold"], styles: ["Statement"], occasions: ["Wedding", "Festive"] },
  {
    id: "p3", slug: "stacking-band-set", name: "Stacking Band Set (3pc)", price: 899,
    category: "rings", badges: ["New Arrival"], imageLabel: "Stacking ring set",
    description: "Three slim bands — plain, twisted, and a single stone — designed to be worn together or separately.",
    images: ["Stacking ring set — all three", "Stacking ring set — worn"],
    variants: [{ name: "Ring Size", options: [{ label: "6" }, { label: "7" }, { label: "8" }, { label: "9" }, { label: "10" }] }],
    colours: ["Gold"], styles: ["Minimal"], occasions: ["Daily Wear", "Gifting"],
  },
  { id: "p4", slug: "kundan-bangle-pair", name: "Kundan Bangle Pair", price: 1799, category: "bangles", badges: ["New Arrival", "Handcrafted"], imageLabel: "Kundan bangle pair", colours: ["Gold", "Red"], styles: ["Traditional"], occasions: ["Wedding", "Festive"] },
  { id: "p5", slug: "minimal-cuff", name: "Minimal Gold Cuff", price: 1099, category: "bracelets", badges: ["New Arrival"], imageLabel: "Minimal gold cuff bracelet", colours: ["Gold"], styles: ["Minimal"], occasions: ["Daily Wear"] },
  { id: "p6", slug: "rope-chain", name: "Rope Chain, 18-inch", price: 1499, category: "chains", badges: ["New Arrival"], imageLabel: "Rope chain necklace", variants: [{ name: "Length", options: [{ label: "16\"" }, { label: "18\"" }, { label: "20\"", priceDelta: 150 }] }], colours: ["Gold", "Silver"], styles: ["Minimal"], occasions: ["Daily Wear"] },
  { id: "p7", slug: "polki-studs", name: "Polki Stud Earrings", price: 999, category: "earrings", badges: ["New Arrival"], imageLabel: "Polki stud earrings", colours: ["Gold", "Pearl White"], styles: ["Traditional"], occasions: ["Festive", "Party"] },
  { id: "p8", slug: "temple-coin-necklace", name: "Temple Coin Necklace", price: 2399, category: "necklaces", badges: ["New Arrival", "Handcrafted"], imageLabel: "Temple coin necklace", colours: ["Gold"], styles: ["Traditional"], occasions: ["Festive", "Wedding"] },
  {
    id: "b1", slug: "classic-solitaire-ring", name: "Classic Solitaire Ring", price: 1599,
    category: "rings", badges: ["Bestseller"], imageLabel: "Classic solitaire ring",
    description: "A single round stone on a plain band — the ring people buy when they want exactly one thing, done well.",
    images: ["Classic solitaire ring — front", "Classic solitaire ring — worn"],
    variants: [{ name: "Ring Size", options: [{ label: "6" }, { label: "7" }, { label: "8" }, { label: "9" }] }, { name: "Metal", options: [{ label: "Gold Plated" }, { label: "Silver Plated", priceDelta: -150 }] }],
    colours: ["Gold", "Silver"], styles: ["Minimal", "Statement"], occasions: ["Gifting", "Daily Wear"],
  },
  { id: "b2", slug: "diamond-tennis-bangle", name: "Diamond Tennis Bangle", price: 2899, category: "bangles", badges: ["Bestseller"], imageLabel: "Diamond tennis bangle", colours: ["Silver"], styles: ["Statement"], occasions: ["Party", "Wedding"] },
  { id: "b3", slug: "everyday-hoop", name: "Everyday Gold Hoops", price: 799, category: "earrings", badges: ["Bestseller"], imageLabel: "Everyday gold hoops", variants: [{ name: "Size", options: [{ label: "Small" }, { label: "Medium" }, { label: "Large", priceDelta: 100 }] }], colours: ["Gold"], styles: ["Minimal"], occasions: ["Daily Wear"] },
  { id: "b4", slug: "chain-link-bracelet", name: "Chain-Link Bracelet", price: 1199, category: "bracelets", badges: ["Bestseller"], imageLabel: "Chain-link bracelet", colours: ["Gold", "Silver"], styles: ["Contemporary"], occasions: ["Daily Wear", "Casual"] },
  {
    id: "b5", slug: "bridal-necklace-set", name: "Bridal Necklace Set", price: 4999,
    category: "necklaces", badges: ["Bestseller", "Limited Edition"], imageLabel: "Bridal necklace set",
    description: "A full set — necklace, earrings, and maang tikka — in a single matched finish. Comes boxed, ready to gift.",
    images: ["Bridal necklace set — full set", "Bridal necklace set — necklace detail", "Bridal necklace set — worn"],
    colours: ["Gold", "Red"], styles: ["Traditional", "Statement"], occasions: ["Wedding"],
  },
  { id: "b6", slug: "box-chain", name: "Box Chain, 20-inch", price: 1399, category: "chains", badges: ["Bestseller"], imageLabel: "Box chain necklace", colours: ["Gold"], styles: ["Minimal"], occasions: ["Daily Wear"] },
  { id: "b7", slug: "floral-jhumka", name: "Floral Jhumka Earrings", price: 1099, category: "earrings", badges: ["Bestseller"], imageLabel: "Floral jhumka earrings", colours: ["Gold", "Green"], styles: ["Traditional"], occasions: ["Festive"] },
  { id: "b8", slug: "charm-bangle", name: "Gold Charm Bangle", price: 1699, category: "bangles", badges: ["Bestseller"], imageLabel: "Gold charm bangle", colours: ["Gold"], styles: ["Contemporary"], occasions: ["Daily Wear", "Gifting"] },
];

export const NEW_ARRIVALS = ALL_PRODUCTS.filter((p) => p.badges?.includes("New Arrival"));
export const BESTSELLERS = ALL_PRODUCTS.filter((p) => p.badges?.includes("Bestseller"));

export const TESTIMONIALS: Testimonial[] = [
  { id: "t1", name: "Ananya, Hyderabad", quote: "Placeholder review — swap for a real customer quote once you have one.", rating: 5 },
  { id: "t2", name: "Priya, Bengaluru", quote: "Placeholder review — swap for a real customer quote once you have one.", rating: 5 },
  { id: "t3", name: "Meera, Chennai", quote: "Placeholder review — swap for a real customer quote once you have one.", rating: 4 },
];
