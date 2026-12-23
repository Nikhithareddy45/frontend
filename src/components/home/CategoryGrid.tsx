import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";

export interface CategoryItem {
  slug: string;
  name: string;
  imageLabel: string;
}

export default function CategoryGrid({ categories }: { categories: CategoryItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
      {categories.map((category) => (
        <Link key={category.slug} href={`/collections/${category.slug}`} className="group block">
          <div className="relative overflow-hidden rounded-2xl">
            <PlaceholderImage
              label={category.imageLabel}
              aspect="aspect-square"
              className="rounded-none transition duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4">
              <span className="font-heading text-lg text-white">{category.name}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
