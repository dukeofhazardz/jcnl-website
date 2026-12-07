/**
 * Engineering page — hidden for now (7 Dec 2026).
 *
 * The route is kept in the tree but returns 404 until the client supplies the
 * project records, references, credentials and photographs listed in
 * CLIENT_TODO.md. The nav tab and the home-page service card are commented out
 * in src/config/site.ts and src/content/page-copy.ts, and the sitemap is built
 * from the nav, so /engineering is neither linked nor announced.
 *
 * The original page is kept verbatim below the guard. To restore it: delete
 * the guard and its import, uncomment the block, and uncomment the nav and
 * service-card entries.
 */
import { notFound } from "next/navigation";

export default function EngineeringPage() {
  notFound();
}

/*
import { HeroCarousel } from "@/components/carousel/hero-carousel";
import { EngineeringApproach } from "@/components/sections/engineering/engineering-approach";
import { EngineeringCapabilities } from "@/components/sections/engineering/engineering-capabilities";
import { EngineeringCta } from "@/components/sections/engineering/engineering-cta";
import { EngineeringPortfolio } from "@/components/sections/engineering/engineering-portfolio";
import { EngineeringSectors } from "@/components/sections/engineering/engineering-sectors";
import { pageMeta } from "@/content/page-copy";
import { heroSlides } from "@/content/slides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Engineering",
  description:
    "Civil engineering works, construction, facility service management and operational training for clients in Energy, Transport and Construction.",
  path: "/engineering",
});

export default function EngineeringPage() {
  const meta = pageMeta.engineering;

  return (
    <>
      <HeroCarousel
        slides={heroSlides.engineering}
        eyebrow={meta.eyebrow}
        label={meta.label}
      />

      <EngineeringCapabilities />
      <EngineeringSectors />
      <EngineeringApproach />
      <EngineeringPortfolio />
      <EngineeringCta />
    </>
  );
}
*/
