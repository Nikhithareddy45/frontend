import { notFound } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/layout/SectionHeading";
import ProductGallery from "@/components/products/ProductGallery";
import ProductPurchasePanel from "@/components/products/ProductPurchasePanel";
import RelatedProducts from "@/components/products/RelatedProducts";
import { ALL_PRODUCTS } from "@/lib/placeholder-data";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({ slug: product.slug }));
}

// Same note as the collections page: remove `Promise<...>` + `await`
// below if your Next.js version still uses synchronous params.
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const sameCategory = ALL_PRODUCTS.filter((p) => p.category === product.category);

  return (
    <PageContainer className="py-12">
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-14">
        <ProductGallery images={product.images ?? [product.imageLabel]} />
        <ProductPurchasePanel product={product} />
      </div>

      <div className="mt-20">
        <SectionHeading title="You May Also Like" />
        <div className="mt-8">
          <RelatedProducts products={sameCategory} excludeSlug={product.slug} />
        </div>
      </div>
    </PageContainer>
  );
}
