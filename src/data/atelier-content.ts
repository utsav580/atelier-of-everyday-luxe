import heroAsset from "@/assets/atelier-hero.webp.asset.json";
import bedroomAsset from "@/assets/project-bedroom.webp.asset.json";
import interiorDetailAsset from "@/assets/project-interior-detail.webp.asset.json";
import ivoryAsset from "@/assets/project-ivory.webp.asset.json";
import kitchenDetailAsset from "@/assets/project-kitchen-detail.webp.asset.json";
import kitchenAsset from "@/assets/project-kitchen.webp.asset.json";
import oakAsset from "@/assets/project-oak.webp.asset.json";
import officeDetailAsset from "@/assets/project-office-detail.webp.asset.json";
import urbanAsset from "@/assets/project-urban.webp.asset.json";
import villaDetailAsset from "@/assets/project-villa-detail.webp.asset.json";
import villaAsset from "@/assets/project-villa.webp.asset.json";
import workspaceAsset from "@/assets/project-workspace.webp.asset.json";
import studioStoryAsset from "@/assets/studio-story.webp.asset.json";

export const studioImages = {
  hero: heroAsset.url,
  story: studioStoryAsset.url,
};

export type StudioProject = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  cover: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  details: string[];
};

export const projects: StudioProject[] = [
  {
    slug: "the-ivory-residence",
    title: "The Ivory Residence",
    category: "Luxury apartment",
    summary: "A sunlit Chandigarh apartment shaped by quiet textures and effortless flow.",
    description:
      "A fictional apartment concept designed around the way a family gathers. Soft, tactile finishes meet considered storage and an open living room that feels generous without losing its intimacy.",
    cover: {
      src: ivoryAsset.url,
      alt: "Warm contemporary apartment living room with a pale sofa and large windows",
    },
    gallery: [
      {
        src: bedroomAsset.url,
        alt: "A calm bedroom finished in layered ivory linen and warm natural materials",
      },
      {
        src: studioStoryAsset.url,
        alt: "Sunlit seating area opening toward a garden-facing window",
      },
    ],
    details: ["Residential interiors", "Layered natural light", "Warm ivory and oak"],
  },
  {
    slug: "the-grand-villa",
    title: "The Grand Villa",
    category: "Residential interior",
    summary: "An open, architectural villa with a thoughtful relationship to the garden.",
    description:
      "The Grand Villa is an illustrative residential concept, balancing generous gathering spaces with quieter corners. Natural timber, stone and broad glazing give the home a grounded, welcoming character.",
    cover: {
      src: villaAsset.url,
      alt: "Contemporary villa living room with a sculptural staircase and timber details",
    },
    gallery: [
      {
        src: villaDetailAsset.url,
        alt: "A contemporary villa exterior with warm timber and broad glazing",
      },
      {
        src: interiorDetailAsset.url,
        alt: "An airy home interior with an open living area and natural light",
      },
    ],
    details: ["Villa interiors", "Indoor-outdoor flow", "Natural stone and timber"],
  },
  {
    slug: "urban-serenity",
    title: "Urban Serenity",
    category: "Modern apartment",
    summary: "A compact city home where every transition feels considered and calm.",
    description:
      "This fictional apartment explores an easy rhythm between dining, rest and everyday routines. A restrained palette and transparent partitions make the available space feel open and personal.",
    cover: {
      src: urbanAsset.url,
      alt: "An elegant open-plan apartment dining room with dark timber and soft daylight",
    },
    gallery: [
      {
        src: bedroomAsset.url,
        alt: "A serene apartment bedroom in warm taupe and soft natural light",
      },
      {
        src: ivoryAsset.url,
        alt: "A quiet living area with sculptural seating and a leafy accent",
      },
    ],
    details: ["Apartment planning", "Flexible living", "Soft neutral palette"],
  },
  {
    slug: "the-oak-house",
    title: "The Oak House",
    category: "Contemporary residence",
    summary: "A relaxed family home anchored by natural finishes and honest materials.",
    description:
      "The Oak House is a fictional contemporary residence centred on thoughtful storage, practical family living and a soft connection between shared rooms. Pale walls and tactile oak keep the setting quietly expressive.",
    cover: {
      src: oakAsset.url,
      alt: "A contemporary family living room with pale upholstery and a natural palette",
    },
    gallery: [
      {
        src: interiorDetailAsset.url,
        alt: "A bright, open family interior with warm timber accents",
      },
      {
        src: studioStoryAsset.url,
        alt: "A generous sitting area framed by a broad garden-facing window",
      },
    ],
    details: ["Whole-home concept", "Family-friendly planning", "Oak and soft stone"],
  },
  {
    slug: "the-modern-workspace",
    title: "The Modern Workspace",
    category: "Commercial interior",
    summary: "A composed workplace that supports focus, collaboration and welcome.",
    description:
      "A fictional studio-office concept with clear circulation and places to pause. Glass partitions preserve daylight while purposeful meeting and focus areas make the workplace feel considered rather than corporate.",
    cover: {
      src: workspaceAsset.url,
      alt: "A modern office corridor with black framed glass partitions and warm lighting",
    },
    gallery: [
      {
        src: officeDetailAsset.url,
        alt: "A contemporary workspace with a quiet material palette and glass walls",
      },
      {
        src: urbanAsset.url,
        alt: "A shared dining table in a modern open-plan interior",
      },
    ],
    details: ["Workplace interiors", "Clear circulation", "Focus and collaboration"],
  },
  {
    slug: "the-heritage-kitchen",
    title: "The Heritage Kitchen",
    category: "Modular kitchen",
    summary: "A warm, practical kitchen pairing clean lines with tactile materials.",
    description:
      "The Heritage Kitchen is an illustrative modular-kitchen concept with a generous island, integrated storage and a measured mix of stone and timber. Its planning keeps everyday tasks close while leaving room to gather.",
    cover: {
      src: kitchenAsset.url,
      alt: "A warm modular kitchen with an ivory stone island and walnut cabinetry",
    },
    gallery: [
      {
        src: kitchenDetailAsset.url,
        alt: "A bright kitchen in daily use with clean white cabinetry and a generous counter",
      },
      {
        src: interiorDetailAsset.url,
        alt: "A dining area beside a contemporary kitchen with natural finishes",
      },
    ],
    details: ["Modular kitchen design", "Integrated storage", "Stone and walnut"],
  },
];

export const studioServices = [
  {
    title: "Residential Interior Design",
    description: "Complete home concepts grounded in the way you live, gather and recharge.",
  },
  {
    title: "Luxury Villa Interiors",
    description: "Thoughtful, whole-home design that brings architecture and landscape together.",
  },
  {
    title: "Modular Kitchen Design",
    description: "Beautifully planned kitchens with considered storage, movement and materials.",
  },
  {
    title: "Bedroom & Living Spaces",
    description: "Restful, personal rooms shaped around comfort, light and everyday rituals.",
  },
  {
    title: "Commercial Interiors",
    description: "Welcoming workplaces and business spaces designed for focus and connection.",
  },
  {
    title: "Renovation & Space Planning",
    description: "A clearer plan for existing spaces, from early layouts through finish selection.",
  },
] as const;

export const designSteps = [
  {
    number: "01",
    title: "Consultation",
    description: "Understanding your requirements, preferences and budget.",
  },
  {
    number: "02",
    title: "Concept & Planning",
    description: "Developing layouts, design concepts and material selections.",
  },
  {
    number: "03",
    title: "Design Development",
    description: "Refining the details, finishes and project specifications.",
  },
  {
    number: "04",
    title: "Execution & Delivery",
    description: "Coordinating the project through to completion.",
  },
] as const;

export const studioPrinciples = [
  "Thoughtful Space Planning",
  "Personalised Design Approach",
  "Attention to Detail",
  "Functional & Timeless Interiors",
] as const;

export const testimonials = [
  {
    quote:
      "The home feels unmistakably ours. Every detail has a purpose, and the rooms feel easy to live in.",
    name: "Ananya & Rohan",
    detail: "Illustrative homeowner story",
  },
  {
    quote:
      "We wanted calm, useful spaces without losing warmth. The balance feels just right.",
    name: "Meera S.",
    detail: "Illustrative homeowner story",
  },
  {
    quote:
      "From the first layout to the material palette, the process felt considered and personal.",
    name: "Kavita & Arjun",
    detail: "Illustrative homeowner story",
  },
] as const;

export const contactDetails = {
  location: "Chandigarh, India",
  phone: "+91 00000 00000",
  email: "hello@atelierspaces.example",
  instagram: "@atelier.spaces.demo",
  instagramUrl: "https://www.instagram.com/",
  whatsappNumberPlaceholder: "910000000000",
  whatsappUrl:
    "https://wa.me/910000000000?text=Hello%20ATELIER%20SPACES%2C%20I%27d%20like%20to%20discuss%20a%20project.",
} as const;

export const budgetOptions = [
  "Below ₹5 lakh",
  "₹5–10 lakh",
  "₹10–20 lakh",
  "₹20–40 lakh",
  "₹40 lakh+",
] as const;

export const propertyTypes = ["Apartment", "Villa", "Office", "Commercial"] as const;

export const enquiryServiceOptions = [
  "Residential Interior Design",
  "Luxury Villa Interiors",
  "Modular Kitchen Design",
  "Bedroom & Living Spaces",
  "Commercial Interiors",
  "Renovation & Space Planning",
] as const;