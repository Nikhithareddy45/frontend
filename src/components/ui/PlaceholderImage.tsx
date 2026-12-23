import { Gem } from "lucide-react";

// Stands in for real product/category/banner photography until Phase 13
// (Cloudinary) is wired up. Swap each usage for a real `next/image` once
// you have the asset — the label is there so you know what should go where.
export default function PlaceholderImage({
  label,
  aspect = "aspect-square",
  className = "",
}: {
  label: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-(--color-bg-secondary) to-(--color-accent)/15 ${aspect} ${className}`}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center text-(--color-accent)/70">
        <Gem size={28} strokeWidth={1.25} />
        <span className="text-xs leading-snug">{label}</span>
      </div>
    </div>
  );
}
