"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { FILTER_OPTIONS } from "@/lib/filter-products";

export default function FilterSidebar({ showCategoryFilter = false }: { showCategoryFilter?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isActive = (key: string, value: string) => searchParams.getAll(key).includes(value);

  const toggleValue = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.getAll(key);
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];

    params.delete(key);
    next.forEach((v) => params.append(key, v));
    params.delete("page"); // reset pagination whenever filters change
    router.push(`${pathname}?${params.toString()}`);
  };

  const toggleAvailability = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get("availability") === "in-stock") {
      params.delete("availability");
    } else {
      params.set("availability", "in-stock");
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  const setPriceBound = (key: "minPrice" | "maxPrice", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      {showCategoryFilter && (
        <FilterGroup title="Category">
          {FILTER_OPTIONS.categories.map((category) => (
            <Checkbox
              key={category}
              label={category.charAt(0).toUpperCase() + category.slice(1)}
              checked={isActive("category", category)}
              onChange={() => toggleValue("category", category)}
            />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Price">
        <div className="flex items-center gap-2">
          <input
            type="number"
            inputMode="numeric"
            placeholder="Min"
            defaultValue={searchParams.get("minPrice") ?? ""}
            onBlur={(e) => setPriceBound("minPrice", e.target.value)}
            className="w-full rounded-lg border border-(--color-text)/20 bg-transparent px-3 py-1.5 text-sm"
          />
          <span className="text-(--color-text)/40">–</span>
          <input
            type="number"
            inputMode="numeric"
            placeholder="Max"
            defaultValue={searchParams.get("maxPrice") ?? ""}
            onBlur={(e) => setPriceBound("maxPrice", e.target.value)}
            className="w-full rounded-lg border border-(--color-text)/20 bg-transparent px-3 py-1.5 text-sm"
          />
        </div>
      </FilterGroup>

      <FilterGroup title="Colour">
        {FILTER_OPTIONS.colours.map((colour) => (
          <Checkbox key={colour} label={colour} checked={isActive("colour", colour)} onChange={() => toggleValue("colour", colour)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Occasion">
        {FILTER_OPTIONS.occasions.map((occasion) => (
          <Checkbox key={occasion} label={occasion} checked={isActive("occasion", occasion)} onChange={() => toggleValue("occasion", occasion)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Style">
        {FILTER_OPTIONS.styles.map((style) => (
          <Checkbox key={style} label={style} checked={isActive("style", style)} onChange={() => toggleValue("style", style)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Availability">
        <Checkbox
          label="In Stock Only"
          checked={searchParams.get("availability") === "in-stock"}
          onChange={toggleAvailability}
        />
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-body text-sm font-medium text-(--color-text)">{title}</p>
      <div className="mt-3 space-y-2">{children}</div>
    </div>
  );
}

function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-(--color-text)/80">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-(--color-text)/30 accent-(--color-accent)"
      />
      {label}
    </label>
  );
}