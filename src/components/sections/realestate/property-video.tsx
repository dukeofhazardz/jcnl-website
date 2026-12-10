import { realEstatePage } from "@/content/real-estate";
import type { PropertyVideo as PropertyVideoData } from "@/content/properties";
import { cn } from "@/lib/cn";

const copy = realEstatePage.detail;

/**
 * The walkthrough clip supplied with a listing.
 *
 * Most clips arrive as portrait phone recordings, so the player is capped at a
 * phone-sized column instead of stretching across the page. The poster frame
 * shows before playback, and the native controls stay visible because this is
 * the one way to see the property move.
 */
export function PropertyVideo({
  video,
  className,
}: {
  video: PropertyVideoData;
  className?: string;
}) {
  return (
    <div className={cn("max-w-[22.5rem]", className)}>
      <div
        className="overflow-hidden rounded-md bg-ink-950"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        <video
          controls
          playsInline
          preload="metadata"
          poster={video.poster}
          width={video.width}
          height={video.height}
          aria-label={video.alt}
          className="h-full w-full"
        >
          <source src={video.src} type="video/mp4" />
          <a href={video.src} className="text-small text-white underline">
            {copy.videoFallback}
          </a>
        </video>
      </div>

      <h2 className="mt-2 text-micro font-normal uppercase text-ink-500">
        {copy.videoLabel}
      </h2>
    </div>
  );
}
