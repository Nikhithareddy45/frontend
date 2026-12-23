"use client";

import { useState } from "react";
import { X } from "lucide-react";

// Swap this out, or later drive it from a /api/settings endpoint so the
// owner can change it without a redeploy.
const MESSAGE = "Free shipping across India on orders above ₹1,999";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-(--color-accent) text-(--color-bg)">
      <div className="relative mx-auto flex max-w-7xl items-center justify-center px-10 py-2">
        <p className="text-center text-xs sm:text-sm">{MESSAGE}</p>
        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 text-(--color-bg)/80 transition hover:text-(--color-bg)"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
