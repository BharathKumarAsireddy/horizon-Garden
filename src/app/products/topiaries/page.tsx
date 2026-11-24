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
  title: "Topiaries",
  description:
    "Shaped and sculpted topiaries for entryways, patios and gardens, available at our Loxahatchee Groves, FL nursery with delivery across Palm Beach County.",
  path: "/products/topiaries",
});

export default function TopiariesPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "Topiaries", path: "/products/topiaries" }]),
        )}
      />
      <Nav />
      <PageBanner
        eyebrow="Topiaries"
        title="Shaped Statement Pieces"
        description="Sculpted topiaries that add instant character to entryways, patios, and gardens."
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
        eyebrow="Why Our Topiaries"
        title="Instant Character, No Guesswork"
        paragraphs={[
          "A well-placed topiary does more for curb appeal than almost anything else in the yard — clean, sculpted shapes that frame an entryway or anchor a patio.",
          "We carry shaped ficus and other classic topiary varieties, pruned and ready to drop straight into your landscape.",
        ]}
        image="/products/topiary.jpg"
        imageAlt="Variegated ficus topiary"
        highlights={[
          "Pruned & shaped, ready to plant",
          "Ideal for entryways & patios",
          "Low-maintenance once established",
        ]}
        imageFirst
      />

      <ProductGallery
        title="Topiaries on the lot"
        images={productGalleries["topiaries"]}
      />
      <MorePlants exclude="topiaries" />
      <FinalCta />
      <Footer />
    </div>
  );
}
