/**
 * Property detail.
 *
 * Every route comes from `src/content/properties.ts` through
 * `generateStaticParams`, so an unknown slug is a 404 rather than an empty page.
 * The route is fully static, which lets the router answer an unknown slug with a
 * real 404 instead of streaming a 200 shell and discovering the miss mid-render.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PropertyDetail } from "@/components/sections/realestate/property-detail";
import { PropertyMasthead } from "@/components/sections/realestate/property-masthead";
import { PropertyNavigation } from "@/components/sections/realestate/property-navigation";
import { SimilarProperties } from "@/components/sections/realestate/similar-properties";
import {
  getAdjacentProperties,
  getPropertyBySlug,
  getSimilarProperties,
  properties,
} from "@/content/properties";
import { realEstatePage } from "@/content/real-estate";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbJsonLd,
  jsonLdString,
  realEstateListingJsonLd,
} from "@/lib/structured-data";

type PageParams = { slug: string };

export function generateStaticParams(): PageParams[] {
  return properties.map((property) => ({ slug: property.slug }));
}

/** Any slug not returned above is a 404, not a rendered page. */
export const ensureStatic = "navigation";

/** Only a file that is actually committed can be used as the social card. */
function existingImage(src: string | null | undefined): string | null {
  if (!src) return null;
  const file = path.join(process.cwd(), "public", src.replace(/^\/+/, ""));
  return existsSync(file) ? src : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return { title: "Property not found", robots: { index: false } };
  }

  const photo = property.images[0];
  const photoSrc = existingImage(photo?.src);
  const posterSrc = existingImage(property.video?.poster);
  // A listing with a clip but no photographs uses the poster as its card, so
  // that is the image a shared link should carry too.
  const image = photoSrc ?? posterSrc;
  const alt =
    (photoSrc ? photo?.alt : property.video?.posterAlt) ?? property.title;
  const imageWidth =
    (photoSrc ? photo?.width : property.video?.width) ?? 1600;
  const imageHeight =
    (photoSrc ? photo?.height : property.video?.height) ?? 1067;

  return pageMetadata({
    title: property.title,
    description: property.summary,
    path: `/real-estate/${property.slug}`,
    noindex: property.isPlaceholder,
    image: image
      ? {
          src: image,
          alt,
          width: imageWidth,
          height: imageHeight,
        }
      : undefined,
  });
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) notFound();

  const { previous, next } = getAdjacentProperties(property.slug);
  const similar = getSimilarProperties(property);
  const listing = realEstateListingJsonLd(
    property,
    existingImage(property.images[0]?.src) ??
      existingImage(property.video?.poster) ??
      undefined,
  );
  const breadcrumb = breadcrumbJsonLd([
    { name: realEstatePage.detail.breadcrumbHome, path: "/" },
    { name: realEstatePage.detail.breadcrumbParent, path: "/real-estate" },
    {
      name: property.title,
      path: `/real-estate/${property.slug}`,
    },
  ]);

  return (
    <>
      <PropertyMasthead property={property} />
      <PropertyDetail property={property} />
      <PropertyNavigation previous={previous} next={next} />
      <SimilarProperties properties={similar} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      {listing ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(listing) }}
        />
      ) : null}
    </>
  );
}
