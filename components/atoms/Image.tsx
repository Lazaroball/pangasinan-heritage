import NextImage, { ImageProps as NextImageProps } from "next/image";
import { twMerge } from "tailwind-merge";

interface ImageProps extends Omit<NextImageProps, "alt"> {
  alt: string; // force alt text to always be provided explicitly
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
  alt,
  rounded = true,
  aspectRatio,
  className,
  fill,
  ...rest
}: ImageProps) {
  return (
    <div
      className={twMerge(
        "relative overflow-hidden",
        rounded && "rounded-card",
        aspectRatio && aspectRatioStyles[aspectRatio],
        // When using `fill` with no aspect ratio (e.g. a hero banner sized by
        // its parent), the wrapper needs an explicit height/width, or it
        // collapses to 0px since `fill` children are positioned absolutely
        // and contribute nothing to the parent's layout size.
        fill && !aspectRatio && "h-full w-full",
        className
      )}
    >
      <NextImage
        alt={alt}
        className="object-cover"
        fill={fill}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        {...rest}
      />
    </div>
  );
}