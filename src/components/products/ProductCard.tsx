import Link from "next/link";
import { Heart } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative">
          <PlaceholderImage label={product.imageLabel} />
          {product.badges?.[0] && (
            <span className="absolute left-3 top-3 rounded-full bg-(--color-accent) px-2.5 py-1 text-[10px] text-(--color-bg)">
              {product.badges[0]}
            </span>
          )}
        </div>
      </Link>

      {/* TODO (Phase 6): wire this up to the Zustand wishlist store */}
      <button
        type="button"
        aria-label="Add to wishlist"
        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-(--color-bg)/90 text-(--color-text) opacity-0 transition group-hover:opacity-100 hover:text-(--color-accent) focus-visible:opacity-100"
      >
        <Heart size={16} />
      </button>

      <div className="mt-3">
        <Link
          href={`/products/${product.slug}`}
          className="font-body text-sm text-(--color-text) transition hover:text-(--color-accent)"
        >
          {product.name}
        </Link>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-body text-sm font-medium text-(--color-text)">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-(--color-text)/50 line-through">
              ₹{product.compareAtPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
