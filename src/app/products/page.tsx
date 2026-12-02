import type { Metadata } from "next";
import Nav from "@/components/site/Nav";
import PageBanner from "@/components/site/PageBanner";
import ProductCatalog from "@/components/site/ProductCatalog";
import QualityPromise from "@/components/site/QualityPromise";
import MulchVarieties from "@/components/site/MulchVarieties";
import HowItWorks from "@/components/site/HowItWorks";
import FinalCta from "@/components/site/FinalCta";
import Footer from "@/components/site/Footer";
import { breadcrumbSchema, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Plants & Landscape Supplies",
  description:
    "Landscape plants, flowers, annuals, topiaries, mulch, topsoil, sand and rock at our Loxahatchee Groves nursery, with pickup or delivery across Palm Beach County.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([{ name: "Products", path: "/products" }]),
        )}
      />
      <Nav />
      <PageBanner
        eyebrow="Our Products"
        title="Everything for your next project, all in one yard"
        description="Pro-grade plants, mulch, and bulk materials, stocked the same way our own crew uses them on the job."
      />
      <ProductCatalog />
      <QualityPromise />
      <MulchVarieties />
      <HowItWorks />
      <FinalCta />
      <Footer />
    </div>
  );
}
