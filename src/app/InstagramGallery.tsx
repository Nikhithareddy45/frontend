import Link from "next/link";
import { AtSign } from "lucide-react";
// lucide-react has no brand/logo icons — see Footer.tsx for the same note.
import PlaceholderImage from "@/components/ui/PlaceholderImage";

// Upload selected Instagram photos to Cloudinary and swap the placeholders
// below for real images — don't hotlink Instagram's own image URLs
// (per blueprint §13), since they can expire or break.
const POSTS = Array.from({ length: 6 }, (_, i) => ({
  id: `insta-${i + 1}`,
  label: `Instagram photo ${i + 1}`,
}));

export default function InstagramGallery() {
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-6">
        {POSTS.map((post) => (
          <PlaceholderImage key={post.id} label={post.label} aspect="aspect-square" />
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm text-(--color-accent) transition hover:text-(--color-accent-hover)"
        >
          <AtSign size={18} />
          @varenyamcreations on Instagram
        </Link>
      </div>
    </div>
  );
}