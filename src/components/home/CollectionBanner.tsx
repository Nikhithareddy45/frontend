import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

export default function CollectionBanner({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  imageLabel,
  reverse = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageLabel: string;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-8 sm:grid-cols-2 sm:gap-12">
      <div className={reverse ? "sm:order-2" : ""}>
        <PlaceholderImage label={imageLabel} aspect="aspect-[4/3]" />
      </div>
      <div className={reverse ? "sm:order-1" : ""}>
        <span className="font-body text-xs uppercase tracking-[0.25em] text-(--color-accent)">
          {eyebrow}
        </span>
        <h3 className="mt-3 font-heading text-2xl text-(--color-text) sm:text-3xl">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-sm text-(--color-text)/75 sm:text-base">
          {description}
        </p>
        <Link
          href={ctaHref}
          className="mt-5 inline-flex items-center border-b border-(--color-accent) pb-0.5 text-sm text-(--color-accent) transition hover:border-(--color-accent-hover) hover:text-(--color-accent-hover)"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
