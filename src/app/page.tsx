import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/layout/SectionHeading";
import HeroCarousel from "@/components/home/HeroCarousel";
import CategoryGrid from "@/components/home/CategoryGrid";
import CollectionBanner from "@/components/home/CollectionBanner";
import BrandStory from "@/components/home/BrandStory";
import InstagramGallery from "@/components/home/InstagramGallery";
import Testimonials from "@/components/home/Testimonials";
import ProductGrid from "@/components/products/ProductGrid";
import {
  HERO_SLIDES,
  CATEGORIES,
  NEW_ARRIVALS,
  BESTSELLERS,
  TESTIMONIALS,
} from "@/lib/placeholder-data";

export default function HomePage() {
  return (
    <>
      <HeroCarousel slides={HERO_SLIDES} />

      <PageContainer className="py-16">
        <SectionHeading
          title="Shop by Category"
          subtitle="Every piece is a testament to meticulous craftsmanship, for both beauty and durability."
          align="center"
        />
        <div className="mt-8">
          <CategoryGrid categories={CATEGORIES} />
        </div>
      </PageContainer>

      <PageContainer className="py-16">
        <SectionHeading title="New Arrivals" subtitle="Fresh off the workbench." />
        <div className="mt-8">
          <ProductGrid products={NEW_ARRIVALS} />
        </div>
      </PageContainer>

      <PageContainer className="py-16">
        <div className="space-y-20">
          <CollectionBanner
            eyebrow="Traditional & Festive"
            title="Jewellery for every celebration"
            description="Statement pieces designed for weddings, festivals, and the moments worth dressing up for."
            ctaLabel="Explore the collection"
            ctaHref="/collections?collection=traditional-festive"
            imageLabel="Traditional & festive collection"
          />
          <CollectionBanner
            eyebrow="Everyday Elegance"
            title="Minimal pieces, worn daily"
            description="Lightweight, contemporary designs made for the everyday — at your desk, on a walk, or layered under a saree."
            ctaLabel="Explore the collection"
            ctaHref="/collections?collection=everyday-elegance"
            imageLabel="Everyday elegance collection"
            reverse
          />
        </div>
      </PageContainer>

      <PageContainer className="py-16">
        <BrandStory />
      </PageContainer>

      <PageContainer className="py-16">
        <SectionHeading title="Bestsellers" subtitle="Loved again and again." />
        <div className="mt-8">
          <ProductGrid products={BESTSELLERS} />
        </div>
      </PageContainer>

      <PageContainer className="py-16">
        <SectionHeading title="From Instagram" align="center" />
        <div className="mt-8">
          <InstagramGallery />
        </div>
      </PageContainer>

      <PageContainer className="py-16">
        <SectionHeading title="What Customers Say" align="center" />
        <div className="mt-8">
          <Testimonials testimonials={TESTIMONIALS} />
        </div>
      </PageContainer>
    </>
  );
}
