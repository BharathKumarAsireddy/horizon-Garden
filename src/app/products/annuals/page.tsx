import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Nav from "@/components/site/Nav";
import PageBanner from "@/components/site/PageBanner";
import Reveal from "@/components/site/Reveal";
import ProductFeature from "@/components/site/ProductFeature";
import MorePlants from "@/components/site/MorePlants";
import ProductGallery from "@/components/site/ProductGallery";
import { productGalleries } from "@/lib/gallery";
import FinalCta from "@/components/site/FinalCta";
import Footer from "@/components/site/Footer";
import { breadcrumbSchema, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Annuals",
  description:
    "Fresh annuals for fast, vibrant color, rotated with the seasons at our Loxahatchee Groves, FL nursery. Serving Wellington, Royal Palm Beach and Palm Beach County.",
  path: "/products/annuals",
});

export default function AnnualsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "Annuals", path: "/products/annuals" }]),
        )}
      />
      <Nav />
      <PageBanner
        eyebrow="Annuals"
        title="Fast, Vibrant Color for Every Season"
        description="Rotated with the seasons, so there's always fresh color ready to plant."
      />

      <div className="mx-auto max-w-[1200px] px-6 pt-16">
        <Reveal>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#336443] transition-opacity hover:opacity-80"
          >
            <ArrowLeft size={16} />
            Back to All Products
          </Link>
        </Reveal>
      </div>

      <ProductFeature
        eyebrow="Why Our Annuals"
        title="The Quickest Way to Refresh a Bed"
        paragraphs={[
          "Annuals are the quickest way to refresh a garden bed or planter. They're fast-growing, budget-friendly, and available in colors that rotate with the calendar.",
          "We restock regularly so you're never stuck choosing between last season's leftovers.",
        ]}
        image="/products/annuals.png"
        imageAlt="Rattlesnake calathea annual"
        highlights={[
          "Restocked every season",
          "Budget-friendly color",
          "Great for beds, borders & containers",
        ]}
      />

      <ProductGallery
        title="Annuals on the benches"
        images={productGalleries["annuals"]}
      />
      <MorePlants exclude="annuals" />
      <FinalCta />
      <Footer />
    </div>
  );
}
