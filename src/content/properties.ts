/**
 * Property listings.
 *
 * This file is the whole data layer. A listing is added, edited or removed
 * here, and its photographs are dropped into /public/images/real-estate/ using
 * the same slug: <slug>-1.jpg, <slug>-2.jpg, and so on. Nothing in the page
 * components needs to change.
 *
 * Only live listings are active. Six SAMPLE records are commented out at the
 * bottom of the array, with their helpers, so the layout can be reviewed again
 * without rewriting the data. A sample carries no address, price, size,
 * developer, estate or title document, and `isPlaceholder: true` would keep it
 * out of structured data, the sitemap and search results. A real record sets
 * `isPlaceholder: false` and publishes.
 *
 * Optional fields are genuinely optional: a real listing that has no size, no
 * title document or no photograph yet simply omits them. The components render
 * only what the record carries, so adding a listing never requires a component
 * change.
 */

import { site, whatsappHref } from "@/config/site";

export type PropertyStatus = "available" | "under-offer" | "sold";

export type PropertyType =
  | "land"
  | "residential"
  | "commercial"
  | "estate"
  | "other";

export type PropertyImage = {
  /** Path under /public. Null while the photograph is still to come. */
  src: string | null;
  /** Required. Describes the photograph, or the view still to be supplied. */
  alt: string;
  /** Real pixel size, used for the social card. Defaults to 1600x1067. */
  width?: number;
  height?: number;
};

/** A direct number for one listing, e.g. the sales line on a flyer. */
export type PropertyContact = {
  /** The person or desk to ask for, when the brief names one. */
  name?: string;
  display: string;
  href: string;
};

/**
 * A walkthrough or drone clip supplied with a listing.
 *
 * The file lives under `/public`, so a new record adds the video and a poster
 * frame at the paths it names. The poster doubles as the card image while a
 * listing has no photographs.
 */
export type PropertyVideo = {
  /** Path under /public. MP4 (H.264) plays everywhere the site supports. */
  src: string;
  /** A frame from the clip, shown before playback and on the listing card. */
  poster: string;
  /** Describes the poster frame itself, which is also the card image. */
  posterAlt: string;
  /** Real pixel size, so the player reserves the right shape. */
  width: number;
  height: number;
  /** Describes what the clip shows, for screen readers. */
  alt: string;
};

/** One configuration in a multi-unit development, with its own price. */
export type PropertyUnitType = {
  name: string;
  price: number;
};

export type Property = {
  id: string;
  slug: string;
  title: string;
  status: PropertyStatus;
  type: PropertyType;
  location: { area: string; city: string; state: string };
  /** Null renders "Price on request". */
  price: number | null;
  currency: "NGN";
  /** Qualifies the price: "Per unit", "Starting price. Priced by unit type." */
  priceNote?: string;
  sizeSqm?: number;
  bedrooms?: number;
  bathrooms?: number;
  summary: string;
  description: string;
  features: string[];
  /** Unit mix for a development sold in more than one configuration. */
  unitTypes?: readonly PropertyUnitType[];
  /** Direct numbers printed on the listing. */
  contacts?: readonly PropertyContact[];
  /** Only when supplied, e.g. "C of O". */
  titleDocument?: string;
  /** Empty until photographs arrive; the detail page keeps a quiet frame. */
  images: PropertyImage[];
  /** A walkthrough clip, when the client supplies one. */
  video?: PropertyVideo;
  /**
   * A real listing whose photographs are still to come: the frame stays, but
   * the shot-list label is suppressed so the page reads as finished.
   */
  hideImagePlaceholderText?: boolean;
  featured?: boolean;
  /** ISO date. Used for the "Newest first" sort. */
  listedAt: string;
  /** True while the record is a sample for layout review. */
  isPlaceholder: boolean;
};

/** The marker the rest of the site uses for a fact the client still owes. */
export const CLIENT_TO_PROVIDE = "[CLIENT TO PROVIDE]";

export const propertyTypeLabels: Record<PropertyType, string> = {
  land: "Land",
  residential: "Residential",
  commercial: "Commercial",
  estate: "Estate",
  other: "Other",
};

export const propertyStatusLabels: Record<PropertyStatus, string> = {
  available: "Available",
  "under-offer": "Under offer",
  sold: "Sold",
};

/*
 * Sample-listing helpers, kept for reference.
 *
 * The six sample records were hidden on 7 December 2026, once live listings
 * arrived. To bring a sample back, uncomment this block and the matching record
 * below, then run the page again.
 *
const placeholderLocation = {
  area: CLIENT_TO_PROVIDE,
  city: CLIENT_TO_PROVIDE,
  state: CLIENT_TO_PROVIDE,
} as const;

// Three frames per listing: <slug>-1.jpg, <slug>-2.jpg, <slug>-3.jpg.
function sampleImages(
  slug: string,
  title: string,
  views: readonly string[],
): PropertyImage[] {
  return views.map((view, index) => ({
    src: `/images/real-estate/${slug}-${index + 1}.jpg`,
    alt: `${title}, ${view}`,
  }));
}

const sampleSummary =
  "A sample record for layout review. The address, size, price and title document are still to be supplied.";

function sampleDescription(title: string): string {
  return `This is a placeholder listing for a ${title.toLowerCase()}. It shows how a real property will be presented once JCNL supplies the address, photographs, size, price and title document.

Nothing in this record describes a property that is currently for sale.`;
}
*/

export const properties: readonly Property[] = [
  {
    id: "property-guzape-terrace-duplex",
    slug: "guzape-terrace-duplex",
    title: "Spacious 3-bedroom terrace duplex with BQ space",
    status: "available",
    type: "residential",
    location: { area: "Guzape", city: "Abuja", state: "FCT" },
    price: 400_000_000,
    currency: "NGN",
    priceNote: "Net.",
    bedrooms: 3,
    bathrooms: 3,
    titleDocument: "FHA Allocation",
    summary:
      "A three-bedroom terrace duplex in the FHA estate at Guzape, Abuja, with two sitting rooms, en-suite bedrooms and land set aside for a boys' quarters. ₦400,000,000, net.",
    description:
      "This three-bedroom terrace duplex sits inside the Federal Housing Authority estate in Guzape, Abuja, a secure and fully tarred estate.\n\nInside, two large sitting rooms sit alongside a guest toilet, and the kitchen has its own pantry. All three bedrooms are en-suite, and the master bedroom is exceptionally large. POP ceilings run through every room.\n\nThe front compound parks up to five cars, and part of the land is set aside for a boys' quarters. The price is ₦400,000,000, net, and the title is an FHA allocation.",
    features: [
      "Two sitting rooms and a guest toilet",
      "Three en-suite bedrooms, with a large master",
      "Kitchen with a separate pantry",
      "POP ceiling finishes in every room",
      "Parking for up to five cars",
      "Land set aside for a boys' quarters",
      "Fully tarred, secure FHA estate",
    ],
    contacts: [
      {
        name: "Evelyn",
        display: "+234-803-507-4079",
        href: "tel:+2348035074079",
      },
      {
        name: "Walter",
        display: "+234-803-469-0009",
        href: "tel:+2348034690009",
      },
    ],
    images: [],
    video: {
      src: "/video/guzape-terrace-duplex.mp4",
      poster: "/images/real-estate/guzape-terrace-duplex-poster.jpg",
      posterAlt:
        "A finished room at the Guzape terrace duplex, with sunlight across the tiled floor",
      width: 360,
      height: 640,
      alt: "Walkthrough of the three-bedroom terrace duplex in the FHA estate at Guzape",
    },
    listedAt: "2026-12-10",
    isPlaceholder: false,
  },
  {
    id: "property-terrace-duplex",
    slug: "gwarinpa-terrace-duplex",
    title: "3 units of 4-bedroom terrace duplex + BQ",
    status: "available",
    type: "residential",
    location: { area: "Gwarinpa", city: "Abuja", state: "FCT" },
    price: 200_000_000,
    currency: "NGN",
    priceNote: "Per unit. Net and non-negotiable.",
    bedrooms: 4,
    summary:
      "Three 4-bedroom terrace duplexes with attached BQ in Gwarinpa, Abuja, offered at 90% completion. Priced at ₦200,000,000 per unit.",
    description:
      "Three units of 4-bedroom terrace duplex with attached boys' quarters are for sale in Gwarinpa, Abuja. The development is 90% complete: roofed, screeded and painted, with a landscaped compound.\n\nEach unit has four bedrooms, each with its own private balcony, two living areas, a guest toilet, a study, a kitchen with a separate wash room, and an attached self-contained BQ.\n\nFinishing includes marble tile flooring, screeded and painted walls, and brass stair and balcony railings. The price is ₦200,000,000 per unit, net and non-negotiable.",
    features: [
      "Four bedrooms, each with a private balcony",
      "Two living areas",
      "Guest toilet and study",
      "Kitchen with a separate wash room",
      "Attached self-contained BQ",
      "Marble tile flooring",
      "Screeded and painted walls",
      "Brass stair and balcony railings",
      "Landscaped compound",
      "90% complete: roofed, screeded and painted",
    ],
    images: [],
    hideImagePlaceholderText: true,
    listedAt: "2026-12-07",
    isPlaceholder: false,
  },
  {
    id: "property-blocks-of-flats",
    slug: "gwarinpa-blocks-of-flats",
    title: "Luxurious blocks of flats",
    status: "available",
    type: "residential",
    location: { area: "Gwarinpa", city: "Abuja", state: "FCT" },
    price: 100_000_000,
    currency: "NGN",
    priceNote: "Starting price. Priced by unit type.",
    summary:
      "Four blocks of eight flats in Gwarinpa, Abuja: 32 units across four configurations, every room en-suite. Prices from ₦100,000,000.",
    description:
      "Four blocks of flats are now selling in Gwarinpa, Abuja. Each block holds eight flats, 32 in total, in four configurations: 4-bedroom, 3-bedroom, 3-bedroom pent floor and 2-bedroom. Every room is en-suite.\n\nThe development has 24-hour power, borehole water, good road access and drainage, and 24/7 security. Markets, malls, schools, recreation and a hospital are within reach.\n\nPrices run from ₦100,000,000 for a 2-bedroom flat to ₦150,000,000 for a 4-bedroom. The unit mix below sets out each configuration.",
    features: [
      "32 flats across four blocks",
      "Every room en-suite",
      "24-hour power",
      "Borehole water",
      "Good road access and drainage",
      "24/7 security",
      "Close to markets, malls, schools, recreation and a hospital",
    ],
    unitTypes: [
      { name: "4-bedroom", price: 150_000_000 },
      { name: "3-bedroom", price: 130_000_000 },
      { name: "3-bedroom pent floor", price: 120_000_000 },
      { name: "2-bedroom", price: 100_000_000 },
    ],
    contacts: [
      { display: "+234-803-469-0000", href: "tel:+2348034690000" },
      { display: "+234-816-082-6809", href: "tel:+2348160826809" },
      { display: "+234-803-507-4079", href: "tel:+2348035074079" },
    ],
    images: [
      {
        src: "/images/real-estate/gwarinpa-blocks-of-flats-1.jpg",
        alt: "Gwarinpa blocks of flats, architectural render of the four-storey elevation",
        width: 591,
        height: 331,
      },
      {
        src: "/images/real-estate/gwarinpa-blocks-of-flats-2.jpg",
        alt: "Gwarinpa blocks of flats, built exterior and paved forecourt",
        width: 1000,
        height: 750,
      },
    ],
    listedAt: "2026-12-07",
    isPlaceholder: false,
  },

  /*
   * Sample records, hidden on 7 December 2026.
   *
   * They stay here so the layout can be reviewed again without rewriting the
   * data. Uncomment the helper block above and any record below to restore it.
   * A restored record keeps `isPlaceholder: true`, so it stays out of the
   * sitemap, structured data and search results.
   *
  {
    id: "property-01",
    slug: "residential-property",
    title: "Residential property",
    status: "available",
    type: "residential",
    location: { ...placeholderLocation },
    price: null,
    currency: "NGN",
    summary: sampleSummary,
    description: sampleDescription("Residential property"),
    features: [],
    images: sampleImages("residential-property", "Residential property", [
      "exterior view",
      "living space",
      "street view",
    ]),
    listedAt: "2026-11-17",
    isPlaceholder: true,
  },
  {
    id: "property-02",
    slug: "commercial-plot",
    title: "Commercial plot",
    status: "available",
    type: "commercial",
    location: { ...placeholderLocation },
    price: null,
    currency: "NGN",
    summary: sampleSummary,
    description: sampleDescription("Commercial plot"),
    features: [],
    images: sampleImages("commercial-plot", "Commercial plot", [
      "plot from the road",
      "boundary and frontage",
      "surrounding buildings",
    ]),
    listedAt: "2026-11-16",
    isPlaceholder: true,
  },
  {
    id: "property-03",
    slug: "estate-land",
    title: "Estate land",
    status: "available",
    type: "estate",
    location: { ...placeholderLocation },
    price: null,
    currency: "NGN",
    summary: sampleSummary,
    description: sampleDescription("Estate land"),
    features: [],
    images: sampleImages("estate-land", "Estate land", [
      "land from above",
      "access road",
      "surrounding development",
    ]),
    listedAt: "2026-11-15",
    isPlaceholder: true,
  },
  {
    id: "property-04",
    slug: "terrace-house",
    title: "Terrace house",
    status: "under-offer",
    type: "residential",
    location: { ...placeholderLocation },
    price: null,
    currency: "NGN",
    summary: sampleSummary,
    description: sampleDescription("Terrace house"),
    features: [],
    images: sampleImages("terrace-house", "Terrace house", [
      "front elevation",
      "living space",
      "street view",
    ]),
    listedAt: "2026-11-14",
    isPlaceholder: true,
  },
  {
    id: "property-05",
    slug: "mixed-use-building",
    title: "Mixed-use building",
    status: "available",
    type: "commercial",
    location: { ...placeholderLocation },
    price: null,
    currency: "NGN",
    summary: sampleSummary,
    description: sampleDescription("Mixed-use building"),
    features: [],
    images: sampleImages("mixed-use-building", "Mixed-use building", [
      "front elevation",
      "ground floor",
      "street view",
    ]),
    listedAt: "2026-11-13",
    isPlaceholder: true,
  },
  {
    id: "property-06",
    slug: "residential-land",
    title: "Residential land",
    status: "available",
    type: "land",
    location: { ...placeholderLocation },
    price: null,
    currency: "NGN",
    summary: sampleSummary,
    description: sampleDescription("Residential land"),
    features: [],
    images: sampleImages("residential-land", "Residential land", [
      "land from above",
      "access road",
      "surroundings",
    ]),
    listedAt: "2026-11-12",
    isPlaceholder: true,
  },
  */
];

/** Sold records stay reachable by URL but are hidden from the grid. */
export function isListed(property: Property): boolean {
  return property.status !== "sold";
}

export function compareNewest(a: Property, b: Property): number {
  return (
    Date.parse(b.listedAt) - Date.parse(a.listedAt) ||
    a.title.localeCompare(b.title)
  );
}

/** Everything the grid may show, newest first. */
export function getListedProperties(): Property[] {
  return properties.filter(isListed).sort(compareNewest);
}

/** Real, publishable records only. Used by JSON-LD and the sitemap. */
export function getPublishedProperties(): Property[] {
  return getListedProperties().filter((property) => !property.isPlaceholder);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((property) => property.slug === slug);
}

export function getAdjacentProperties(slug: string): {
  previous: Property | undefined;
  next: Property | undefined;
} {
  const listed = getListedProperties();
  const index = listed.findIndex((property) => property.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };

  return {
    previous: listed[index - 1],
    next: listed[index + 1],
  };
}

/** Same type first, then the newest of the rest. */
export function getSimilarProperties(
  property: Property,
  limit = 3,
): Property[] {
  return getListedProperties()
    .filter((entry) => entry.slug !== property.slug)
    .sort((a, b) => {
      const aMatch = a.type === property.type ? 0 : 1;
      const bMatch = b.type === property.type ? 0 : 1;
      return aMatch - bMatch || compareNewest(a, b);
    })
    .slice(0, limit);
}

const naira = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

export const PRICE_ON_REQUEST = "Price on request";

/** ₦ with thousands separators, no decimals. */
export function formatNaira(value: number): string {
  return `₦${naira.format(value)}`;
}

export function formatPropertyPrice(price: number | null): string {
  return price === null ? PRICE_ON_REQUEST : formatNaira(price);
}

/**
 * "Area, City, State", without repeating a value. A record still waiting on its
 * location renders the marker once, not three times.
 */
export function propertyLocationLabel(property: Property): string {
  const parts = [
    property.location.area,
    property.location.city,
    property.location.state,
  ].filter((part) => part && part !== CLIENT_TO_PROVIDE);

  const unique = [...new Set(parts)];
  return unique.length > 0 ? unique.join(", ") : CLIENT_TO_PROVIDE;
}

export function propertyUrl(slug: string): string {
  return new URL(`/real-estate/${slug}`, site.url).toString();
}

export function propertyEnquiryMessage(property: Property): string {
  return `Hello, I would like to enquire about ${property.title} (${propertyUrl(property.slug)}).`;
}

export function propertyViewingMessage(property: Property): string {
  return `Hello, I would like to request a viewing of ${property.title} (${propertyUrl(property.slug)}).`;
}

export function propertyWhatsappHref(property: Property): string {
  return whatsappHref(propertyEnquiryMessage(property));
}

/** Carries the listing into the contact form's service and message fields. */
export function propertyContactHref(slug: string): string {
  return `/contact?service=real-estate&property=${encodeURIComponent(slug)}`;
}
