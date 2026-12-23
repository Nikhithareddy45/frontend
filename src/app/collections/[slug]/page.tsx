import { notFound } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/layout/SectionHeading";
import FilterSidebar from "@/components/products/FilterSidebar";
import MobileFilterDrawer from "@/components/products/MobileFilterDrawer";
import SortDropdown from "@/components/products/SortDropdown";
import ActiveFilterChips from "@/components/products/ActiveFilterChips";
import ProductGridWithLoadMore from "@/components/products/ProductGridWithLoadMore";
import { ALL_PRODUCTS, CATEGORIES } from "@/lib/placeholder-data";
import { parseFilters, filterAndSortProducts } from "@/lib/filter-products";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

// Next.js 15+ note: both params and searchParams are Promises here.
// Drop the `Promise<...>` + `await` on each if your version differs.
export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const filters = parseFilters(resolvedSearchParams);
  const categoryProducts = ALL_PRODUCTS.filter((p) => p.category === category.slug);
  const products = filterAndSortProducts(categoryProducts, filters);

  return (
    <PageContainer className="py-12">
      <SectionHeading
        title={category.name}
        subtitle={`${products.length} piece${products.length === 1 ? "" : "s"}`}
      />

      <div className="mt-8 flex items-center justify-between gap-4">
        {/* No category checkbox here — the category is already fixed by the URL */}
        <MobileFilterDrawer />
        <SortDropdown />
      </div>

      <div className="mt-4">
        <ActiveFilterChips />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <FilterSidebar />
        </aside>
        <div>
          {products.length > 0 ? (
            <ProductGridWithLoadMore key={JSON.stringify(resolvedSearchParams)} products={products} />
          ) : (
            <p className="text-sm text-(--color-text)/70">No products match these filters yet.</p>
          )}
        </div>
      </div>
    </PageContainer>
  );
}