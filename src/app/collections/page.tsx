import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/layout/SectionHeading";
import FilterSidebar from "@/components/products/FilterSidebar";
import MobileFilterDrawer from "@/components/products/MobileFilterDrawer";
import SortDropdown from "@/components/products/SortDropdown";
import ActiveFilterChips from "@/components/products/ActiveFilterChips";
import ProductGridWithLoadMore from "@/components/products/ProductGridWithLoadMore";
import { ALL_PRODUCTS } from "@/lib/placeholder-data";
import { parseFilters, filterAndSortProducts } from "@/lib/filter-products";

// Same Next.js 15+ note as the product/category pages: searchParams is a
// Promise here. Drop the `Promise<...>` + `await` if your version differs.
export default async function AllCollectionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const filters = parseFilters(resolvedSearchParams);
  const products = filterAndSortProducts(ALL_PRODUCTS, filters);

  return (
    <PageContainer className="py-12">
      <SectionHeading title="All Collections" subtitle={`${products.length} pieces`} />

      <div className="mt-8 flex items-center justify-between gap-4">
        <MobileFilterDrawer showCategoryFilter />
        <SortDropdown />
      </div>

      <div className="mt-4">
        <ActiveFilterChips />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <FilterSidebar showCategoryFilter />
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