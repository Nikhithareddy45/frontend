import Link from "next/link";
import { AtSign } from "lucide-react";
// lucide-react has no brand/logo icons (Instagram, Facebook, etc. were
// removed from the package) — AtSign reads naturally next to "@handle".

const FOOTER_COLUMNS = [
  {
    heading: "Shop",
    links: [
      { label: "Earrings", href: "/collections/earrings" },
      { label: "Rings", href: "/collections/rings" },
      { label: "Necklaces", href: "/collections/necklaces" },
      { label: "Bracelets", href: "/collections/bracelets" },
      { label: "Bangles", href: "/collections/bangles" },
      { label: "Chains", href: "/collections/chains" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Varenyam", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Policies",
    links: [
      { label: "Shipping Policy", href: "/policies/shipping" },
      { label: "Returns & Refunds", href: "/policies/returns" },
      { label: "Privacy Policy", href: "/policies/privacy" },
      { label: "Terms & Conditions", href: "/policies/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-(--color-bg-secondary) text-(--color-text)">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <h3 className="font-heading text-xl text-(--color-accent)">
            Varenyam Creations
          </h3>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-(--color-text)/75">
            Handcrafted and imitation jewellery for everyday elegance and
            festive celebration.
          </p>
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm transition hover:text-(--color-accent)"
          >
            <AtSign size={18} />
            Follow us on Instagram
          </Link>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.heading}>
            <h4 className="font-body text-sm font-medium text-(--color-accent)">
              {column.heading}
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-(--color-text)/75 transition hover:text-(--color-text)"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-black/10 px-4 py-4 text-center text-xs text-(--color-text)/60 sm:px-6">
        © {new Date().getFullYear()} Varenyam Creations. All rights reserved.
      </div>
    </footer>
  );
}