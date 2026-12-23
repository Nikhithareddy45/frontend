"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import FilterSidebar from "./FilterSidebar";

export default function MobileFilterDrawer({ showCategoryFilter = false }: { showCategoryFilter?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-full border border-(--color-text)/20 px-4 py-2 text-sm text-(--color-text)"
      >
        <SlidersHorizontal size={16} />
        Filters
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
            className="flex-1 bg-black/40"
          />
          <div className="w-80 max-w-[85vw] overflow-y-auto bg-(--color-bg) p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-heading text-lg text-(--color-accent)">Filters</span>
              <button type="button" aria-label="Close filters" onClick={() => setOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <FilterSidebar showCategoryFilter={showCategoryFilter} />
          </div>
        </div>
      )}
    </div>
  );
}