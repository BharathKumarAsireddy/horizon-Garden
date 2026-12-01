import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/site/Nav";
import PageBanner from "@/components/site/PageBanner";
import Reveal from "@/components/site/Reveal";
import FinalCta from "@/components/site/FinalCta";
import Footer from "@/components/site/Footer";
import { breadcrumbSchema, jsonLd, pageMetadata } from "@/lib/seo";
import {
  TEAM_PHOTO_HEIGHT,
  TEAM_PHOTO_WIDTH,
  groupPhoto,
  owners,
  team,
  type TeamMember,
} from "@/lib/team";

export const metadata: Metadata = pageMetadata({
  title: "Our Team",
  description:
    "Meet Jason and Liz, the owners of Horizon Gardens, and the crew who run our plant nursery and landscape supply yard in Loxahatchee Groves, FL.",
  path: "/team",
});

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-[640px] text-center">
      <div className="mb-4 text-[13px] font-semibold tracking-[0.14em] text-[#85ab8b] uppercase">
        {eyebrow}
      </div>
      <h2 className="m-0 text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.05] font-normal tracking-[-0.03em] text-[#1f2a1d]">
        {title}
      </h2>
      {body && (
        <p className="mt-4 text-[1.02rem] leading-relaxed text-[#4b5b47]">
          {body}
        </p>
      )}
    </Reveal>
  );
}

function OwnerCard({ person, delay }: { person: TeamMember; delay: number }) {
  return (
    <Reveal delay={delay}>
      <figure className="group m-0 overflow-hidden rounded-[28px] bg-white shadow-[0_18px_50px_rgba(31,42,29,0.12)]">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={person.src}
            alt={person.alt}
            width={TEAM_PHOTO_WIDTH}
            height={TEAM_PHOTO_HEIGHT}
            sizes="(min-width: 1024px) 480px, (min-width: 640px) 45vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#141c12]/70 to-transparent"
          />
          <span className="absolute top-5 left-5 rounded-full bg-[#e8895a] px-4 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_6px_18px_rgba(0,0,0,0.25)]">
            {person.role}
          </span>
        </div>
        <figcaption className="px-7 py-6">
          <div className="font-display text-[1.9rem] leading-none text-[#1f2a1d]">
            {person.name}
          </div>
          <div className="mt-2 text-[14px] font-medium text-[#4b5b47]">
            {person.role}, Horizon Gardens Inc.
          </div>
        </figcaption>
      </figure>
    </Reveal>
  );
}

function MemberCard({ person, delay }: { person: TeamMember; delay: number }) {
  return (
    <Reveal
      delay={delay}
      className="w-[calc(50%-8px)] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
    >
      <figure className="group relative m-0 overflow-hidden rounded-[22px] bg-[#1f2a1d] shadow-[0_10px_30px_rgba(31,42,29,0.1)]">
        <Image
          src={person.src}
          alt={person.alt}
          width={TEAM_PHOTO_WIDTH}
          height={TEAM_PHOTO_HEIGHT}
          sizes="(min-width: 1024px) 285px, 50vw"
          className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#10160e]/90 via-[#10160e]/45 to-transparent px-4 pt-14 pb-4 sm:px-5 sm:pb-5">
          <div className="text-[0.95rem] font-semibold text-white sm:text-[1.05rem]">
            {person.name}
          </div>
          <div className="mt-0.5 text-[13px] font-medium text-[#f4c79a]">
            {person.role}
          </div>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function TeamPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbSchema([{ name: "Our Team", path: "/team" }]),
        )}
      />
      <Nav />
      <PageBanner
        eyebrow="Our Team"
        title="The people behind the yard"
        description="The crew in Loxahatchee Groves who know plants, materials and South Florida landscapes — and are glad to help with yours."
      />

      {/* The whole crew */}
      <section className="px-6 pt-16">
        <Reveal className="mx-auto max-w-[1200px]">
          <figure className="m-0 overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(31,42,29,0.18)]">
            <Image
              src={groupPhoto.src}
              alt={groupPhoto.alt}
              width={groupPhoto.width}
              height={groupPhoto.height}
              sizes="(min-width: 1248px) 1200px, 100vw"
              preload
              className="h-auto w-full"
            />
          </figure>
        </Reveal>
      </section>

      {/* Owners */}
      <section className="px-6 py-20">
        <SectionHeading
          eyebrow="Owners"
          title="Meet Jason & Liz"
          body="Horizon Gardens is owned and run by Jason and Liz. Stop by the yard and say hello."
        />
        <div className="mx-auto grid max-w-[980px] gap-8 sm:grid-cols-2">
          {owners.map((p, i) => (
            <OwnerCard key={p.src} person={p} delay={i * 120} />
          ))}
        </div>
      </section>

      {/* Crew */}
      <section className="bg-[#eef1e7] px-6 py-20">
        <SectionHeading
          eyebrow="The Crew"
          title="Here to help you load up"
          body="From picking plants to loading mulch and scheduling deliveries, this is the team that keeps the yard running."
        />
        {/* Flex-wrap (not grid) so a short last row sits centered. */}
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-4 sm:gap-6">
          {team.map((p, i) => (
            <MemberCard key={p.src} person={p} delay={(i % 4) * 80} />
          ))}
        </div>
      </section>

      <FinalCta />
      <Footer />
    </div>
  );
}
