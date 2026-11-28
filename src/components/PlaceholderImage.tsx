interface Props {
  src: string;
  alt: string;
  label: string;
  aspectRatio?: string;
  className?: string;
}

/** Static wrapper: no transforms, zoom or animation, so swapped-in photography renders cleanly. */
export default function PlaceholderImage({ src, alt, label, aspectRatio = "4 / 5", className = "" }: Props) {
  return (
    <div className={`w-full overflow-hidden ${className}`} style={{ aspectRatio }} data-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
    </div>
  );
}
