import Image from "next/image";
import type { Photo } from "@/content/media";

/**
 * Every photograph on the site goes through here.
 *
 * The grading is not decoration. Real jobsites are full of yellow and orange
 * machines, silt fence and cones, and left ungraded they blow the site's orange budget
 * before a single CTA is drawn. Desaturating and multiplying the soil tone back
 * over the image pulls machine colour down into the palette, and has the side
 * effect of making photos from different sources look like one shoot.
 *
 * This component owns `position: relative` because next/image `fill` needs a
 * positioned box. Do NOT pass `absolute` in className - Tailwind emits
 * .relative after .absolute, so it would lose the cascade and collapse the box
 * to zero height. Wrap it in a positioned parent and size it with h-/w- instead.
 */

const WASH = {
  hero: 0.38,
  inline: 0.26,
} as const;

export function SitePhoto({
  photo,
  intensity = "inline",
  priority = false,
  quality,
  sizes,
  className = "",
  imageClassName = "",
}: {
  photo: Photo;
  intensity?: keyof typeof WASH;
  priority?: boolean;
  /** Must be one of images.qualities in next.config.ts. */
  quality?: number;
  /** Required for full-bleed images so the browser picks a sane source. */
  sizes: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-soil-deep ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        priority={priority}
        quality={quality ?? (intensity === "hero" ? 62 : 75)}
        placeholder="blur"
        sizes={sizes}
        fill
        style={photo.position ? { objectPosition: photo.position } : undefined}
        className={`object-cover [filter:saturate(0.62)_contrast(1.06)_brightness(0.9)] ${imageClassName}`}
      />
      {/* Pulls the whole frame toward the ground tones. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-soil-deep mix-blend-multiply"
        style={{ opacity: WASH[intensity] }}
      />
      {/* Warms the shadows so the greys read as earth rather than concrete. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-soil-mid mix-blend-soft-light opacity-40"
      />
    </div>
  );
}
