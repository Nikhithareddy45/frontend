"use client";

import { useState } from "react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

export default function ProductGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <PlaceholderImage label={images[active]} aspect="aspect-square" />

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === active}
              className={`overflow-hidden rounded-lg border-2 transition ${
                index === active ? "border-(--color-accent)" : "border-transparent"
              }`}
            >
              <PlaceholderImage label={`#${index + 1}`} aspect="aspect-square" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
