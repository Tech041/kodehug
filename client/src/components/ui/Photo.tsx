type Props = { src: string; alt: string; className?: string };

export default function Photo({ src, alt, className = "" }: Props) {
  return src ? (
    <img loading="lazy" src={src} alt={alt} className={` ${className}`} />
  ) : (
    <div
      role="img"
      aria-label={alt}
      className={`bg-linear-to-br from-teal to-ink  ${className}`}
    />
  );
}
