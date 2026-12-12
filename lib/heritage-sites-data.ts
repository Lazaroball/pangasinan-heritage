export type HeritageCategory = "nature" | "cultural" | "historical" | "relaxation";

export interface VisitorInfoItem {
  label: string;
  value: string;
}

export interface HeritageSite {
  slug: string;
  name: string;
  location: string;
  category: HeritageCategory;
  categoryLabel: string;
  description: string; // short card description
  image: string; // full-size image (detail page, hero)
  thumbnail: string; // small image for cards (faster on mobile data)
  imageAlt: string;
  intro: string; // detail page lead paragraph
  about: string; // detail page "about" section
  significance: string; // detail page "why it matters" section
  highlights: string[]; // visitor highlights list
  visitorInfo: VisitorInfoItem[]; // practical info table
}

export const heritageSites: HeritageSite[] = [
  {
    slug: "hundred-islands",
    name: "Hundred Islands",
    location: "Alaminos City",
    category: "nature",
    categoryLabel: "Natural Wonder",
    description:
      "Discover the breathtaking island formations and crystal-clear waters of one of Pangasinan's most iconic natural attractions.",
    image: "/images/hundred-islands.webp",
    thumbnail: "/images/hundred-islands-sm.webp",
    imageAlt:
      "Aerial view of limestone islands and turquoise water at Hundred Islands National Park, Alaminos, Pangasinan",
    intro:
      "A national park made up of more than a hundred limestone islands scattered across the Lingayen Gulf, each carved by wind, waves, and time.",
    about:
      "Hundred Islands National Park is one of the Philippines' first national parks, spread across the coastal waters of Alaminos City. The islands range from small rock outcrops to larger islands with beaches, hiking trails, and viewing decks, and are best explored by boat.",
    significance:
      "The park protects a fragile limestone-island ecosystem and is a longstanding symbol of Pangasinan's coastal identity, drawing visitors from across the country while supporting local boatmen and island communities.",
    highlights: [
      "Island-hopping by boat between Governor's, Quezon, and Children's Islands",
      "Swimming and snorkeling in sheltered coves",
      "Zip-lining and cliff-jumping on select islands",
      "Sunset views over the Lingayen Gulf",
    ],
    visitorInfo: [
      { label: "Best time to visit", value: "November to May, dry season" },
      { label: "How to get there", value: "Boat terminal at Lucap Wharf, Alaminos City" },
      { label: "Typical visit length", value: "Half-day to full-day" },
      { label: "Good for", value: "Families, swimmers, day-trippers" },
    ],
  },
  {
    slug: "cape-bolinao-lighthouse",
    name: "Cape Bolinao Lighthouse",
    location: "Bolinao",
    category: "historical",
    categoryLabel: "Historical Landmark",
    description:
      "Experience one of Pangasinan's historic landmarks overlooking the beautiful coastline of Bolinao.",
    image: "/images/cape-bolinao.webp",
    thumbnail: "/images/cape-bolinao-sm.webp",
    imageAlt:
      "The white Cape Bolinao Lighthouse standing on a coastal hill overlooking the sea in Bolinao, Pangasinan",
    intro:
      "One of the tallest lighthouses in the Philippines, standing watch over the northern tip of Pangasinan since the Spanish colonial period.",
    about:
      "Cape Bolinao Lighthouse sits atop Punta Piedra Point, offering sweeping views of the West Philippine Sea. Built in the early 1900s, its structure and grounds remain a functioning navigational landmark and a well-known viewpoint for visitors.",
    significance:
      "As one of the country's oldest operating lighthouses, it represents Pangasinan's maritime history and its long relationship with the sea, guiding vessels along the coast for more than a century.",
    highlights: [
      "Panoramic views of the Bolinao coastline and open sea",
      "Photographing the lighthouse tower and colonial-era structure",
      "Watching the sunset from the hilltop grounds",
      "Short, easy walk from the parking area to the viewpoint",
    ],
    visitorInfo: [
      { label: "Best time to visit", value: "Late afternoon, for sunset" },
      { label: "How to get there", value: "By tricycle or private vehicle from Bolinao town proper" },
      { label: "Typical visit length", value: "1–2 hours" },
      { label: "Good for", value: "Photographers, history enthusiasts, couples" },
    ],
  },
  {
    slug: "balungao-hot-spring",
    name: "Balungao Hot Spring",
    location: "Balungao",
    category: "relaxation",
    categoryLabel: "Natural Spring",
    description:
      "Relax and experience the natural geothermal waters surrounded by Pangasinan's beautiful landscape.",
    image: "/images/balungao-hot-spring.webp",
    thumbnail: "/images/balungao-hot-spring-sm.webp",
    imageAlt:
      "Natural geothermal hot spring pools surrounded by lush greenery in Balungao, Pangasinan",
    intro:
      "A cluster of natural geothermal pools tucked into the forested hills of Balungao, fed by mineral-rich spring water.",
    about:
      "Balungao Hot Spring is part of a small eco-park at the base of Mount Balungao, where naturally warm, mineral-rich water flows into a series of pools. The surrounding grounds are shaded by trees and maintained as a community-run tourism site.",
    significance:
      "The spring is valued both for its believed therapeutic mineral content and as an example of community-based, low-impact tourism that keeps the surrounding forest intact.",
    highlights: [
      "Soaking in naturally warm mineral pools",
      "Walking trails through the surrounding forest",
      "Picnic areas near the springs",
      "A cooler, quieter alternative to Pangasinan's beach destinations",
    ],
    visitorInfo: [
      { label: "Best time to visit", value: "Morning, to avoid midday heat" },
      { label: "How to get there", value: "By tricycle or private vehicle from Balungao town center" },
      { label: "Typical visit length", value: "2–3 hours" },
      { label: "Good for", value: "Relaxation, families, nature walks" },
    ],
  },
];

export function getHeritageSiteBySlug(slug: string): HeritageSite | undefined {
  return heritageSites.find((site) => site.slug === slug);
}

export function getRelatedHeritageSites(slug: string, count = 2): HeritageSite[] {
  return heritageSites.filter((site) => site.slug !== slug).slice(0, count);
}