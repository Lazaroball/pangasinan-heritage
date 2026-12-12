import NextImage, { ImageProps as NextImageProps } from "next/image";
import { twMerge } from "tailwind-merge";
import { withBasePath } from "@/lib/asset-path";

interface ImageProps extends Omit<NextImageProps, "alt" | "src"> {
  src: string;
  alt: string; // force alt text to always be provided explicitly ("" for decorative images)
  rounded?: boolean;
  aspectRatio?: "square" | "video" | "portrait" | "wide";
}

const aspectRatioStyles: Record<NonNullable<ImageProps["aspectRatio"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
};

export function Image({
  src,
  alt,
  rounded = true,
  aspectRatio,
  className,
  fill,
  width,
  height,
  ...rest
}: ImageProps) {
  // With an aspect ratio, the wrapper reserves the space (no layout shift) and the
  // image fills and crops to it, so the photo always matches the frame.
  const useFill = fill || Boolean(aspectRatio);

  return (
    <div
      className={twMerge(
        "relative overflow-hidden bg-mint",
        rounded && "rounded-card",
        aspectRatio && aspectRatioStyles[aspectRatio],
        // When using `fill` with no aspect ratio (e.g. a hero banner sized by
        // its parent), the wrapper needs an explicit height/width, or it
        // collapses to 0px since `fill` children are positioned absolutely.
        fill && !aspectRatio && "h-full w-full",
        className
      )}
    >
      <NextImage
        src={withBasePath(src)}
        alt={alt}
        className="object-cover"
        fill={useFill}
        width={useFill ? undefined : width}
        height={useFill ? undefined : height}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        {...rest}
      />
    </div>
  );
}
