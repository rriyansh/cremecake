import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
  imageClassName?: string;
  contain?: boolean;
  priority?: boolean;
}

/** Fixed-ratio, overflow-safe frame for production photography. */
export default function PlaceholderImage({
  src,
  alt,
  aspectRatio = "4 / 5",
  className = "",
  imageClassName = "",
  contain = false,
  priority = false,
}: Props) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ aspectRatio }}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className={`${contain ? "object-contain" : "object-cover saturate-[0.92] contrast-[0.98]"} ${imageClassName}`}
      />
    </div>
  );
}
