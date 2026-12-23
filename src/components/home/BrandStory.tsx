import PlaceholderImage from "@/components/ui/PlaceholderImage";

export default function BrandStory() {
  return (
    <div className="grid items-center gap-8 sm:grid-cols-2 sm:gap-12">
      <div>
        <span className="font-body text-xs uppercase tracking-[0.25em] text-(--color-accent)">
          Our Craft
        </span>
        <h2 className="mt-3 font-heading text-3xl text-(--color-text) sm:text-4xl">
          Handcrafted Stories
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-(--color-text)/75 sm:text-base">
          Every piece at Varenyam begins as a sketch and ends in the hands of
          an artisan — shaped, set and finished by people who have spent
          years perfecting their craft. We design for the moments jewellery
          is worn for: a festival morning, a wedding evening, or an ordinary
          day that deserves a little shine.
        </p>
      </div>
      <PlaceholderImage label="Brand story photo or video" aspect="aspect-[4/3]" />
    </div>
  );
}
