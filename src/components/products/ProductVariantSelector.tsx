"use client";

import { useState } from "react";
import type { ProductVariantGroup, ProductVariantOption } from "@/types/product";

export default function ProductVariantSelector({
  variants,
  onPriceDeltaChange,
}: {
  variants: ProductVariantGroup[];
  onPriceDeltaChange?: (totalDelta: number) => void;
}) {
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(variants.map((group) => [group.name, group.options[0]?.label ?? ""]))
  );

  const handleSelect = (groupName: string, option: ProductVariantOption) => {
    const next = { ...selected, [groupName]: option.label };
    setSelected(next);

    const totalDelta = variants.reduce((sum, group) => {
      const chosenOption = group.options.find((o) => o.label === next[group.name]);
      return sum + (chosenOption?.priceDelta ?? 0);
    }, 0);
    onPriceDeltaChange?.(totalDelta);
  };

  return (
    <div className="space-y-4">
      {variants.map((group) => (
        <div key={group.name}>
          <p className="text-xs uppercase tracking-wide text-(--color-text)/60">{group.name}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {group.options.map((option) => {
              const isSelected = selected[group.name] === option.label;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleSelect(group.name, option)}
                  aria-pressed={isSelected}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${
                    isSelected
                      ? "border-(--color-accent) bg-(--color-accent) text-(--color-bg)"
                      : "border-(--color-text)/20 text-(--color-text) hover:border-(--color-accent)"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
