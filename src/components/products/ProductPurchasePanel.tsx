"use client";

import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import ProductVariantSelector from "./ProductVariantSelector";
import type { Product } from "@/types/product";

export default function ProductPurchasePanel({ product }: { product: Product }) {
  const [priceDelta, setPriceDelta] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const displayedPrice = product.price + priceDelta;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl text-(--color-text) sm:text-3xl">{product.name}</h1>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-body text-xl text-(--color-text)">
            ₹{displayedPrice.toLocaleString("en-IN")}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-(--color-text)/50 line-through">
              ₹{product.compareAtPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
        {/* This price updates live as a preview only — the backend always
            recalculates it from scratch at checkout (blueprint §7, §19). */}
      </div>

      {product.description && (
        <p className="text-sm leading-relaxed text-(--color-text)/75">{product.description}</p>
      )}

      {product.variants && product.variants.length > 0 && (
        <ProductVariantSelector variants={product.variants} onPriceDeltaChange={setPriceDelta} />
      )}

      <div>
        <p className="text-xs uppercase tracking-wide text-(--color-text)/60">Quantity</p>
        <div className="mt-2 inline-flex items-center rounded-full border border-(--color-text)/20">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-9 w-9 items-center justify-center text-(--color-text) transition hover:text-(--color-accent)"
          >
            <Minus size={14} />
          </button>
          <span className="w-8 text-center text-sm">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-9 w-9 items-center justify-center text-(--color-text) transition hover:text-(--color-accent)"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        {/* TODO (Phase 6): wire to the Zustand cart store with
            { product, quantity, selectedVariants } */}
        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-(--color-accent) px-6 py-3 text-sm text-(--color-bg) transition hover:bg-(--color-accent-hover)"
        >
          <ShoppingBag size={18} />
          Add to Cart
        </button>
        {/* TODO (Phase 6): wire to the Zustand wishlist store */}
        <button
          type="button"
          aria-label="Add to wishlist"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-(--color-text)/20 text-(--color-text) transition hover:border-(--color-accent) hover:text-(--color-accent)"
        >
          <Heart size={18} />
        </button>
      </div>
    </div>
  );
}
