"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { X } from "lucide-react";

const LABELS: Record<string, string> = {
  category: "Category",
  colour: "Colour",
  occasion: "Occasion",
  style: "Style",
};

export default function ActiveFilterChips() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const chips: { key: string; value: string }[] = [];
  for (const key of ["category", "colour", "occasion", "style"]) {
    for (const value of searchParams.getAll(key)) {
      chips.push({ key, value });
    }
  }
  if (searchParams.get("minPrice") || searchParams.get("maxPrice")) {
    chips.push({
      key: "price",
      value: `₹${searchParams.get("minPrice") ?? "0"} – ₹${searchParams.get("maxPrice") ?? "∞"}`,
    });
  }
  if (searchParams.get("availability") === "in-stock") {
    chips.push({ key: "availability", value: "In Stock" });
  }

  if (chips.length === 0) return null;

  const removeChip = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (key === "price") {
      params.delete("minPrice");
      params.delete("maxPrice");
    } else if (key === "availability") {
      params.delete("availability");
    } else {
      const remaining = params.getAll(key).filter((v) => v !== value);
      params.delete(key);
      remaining.forEach((v) => params.append(key, v));
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <button
          key={`${chip.key}-${chip.value}`}
          type="button"
          onClick={() => removeChip(chip.key, chip.value)}
          className="inline-flex items-center gap-1.5 rounded-full bg-(--color-bg-secondary) px-3 py-1 text-xs text-(--color-text)"
        >
          {LABELS[chip.key] ? `${LABELS[chip.key]}: ${chip.value}` : chip.value}
          <X size={12} />
        </button>
      ))}
    </div>
  );
}