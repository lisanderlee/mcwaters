import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudies } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Featured work with Casa Zuma, Goop, Verishop, and ANDPUP — retail consulting case studies in product development, merchandising, and marketplace growth.",
};

export default function CaseStudiesPage() {
  return (
    <div className="section-padding">
      <div className="container-wide flex flex-col gap-16">
        <FadeIn>
          <SectionHeading
            eyebrow="Case Studies"
            title="Selected client work"
            description="Image-driven case studies spanning product development, merchandising, marketplace growth, and brand partnerships."
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <FadeIn key={study.slug} delay={index * 0.08}>
              <Link
                href={`/case-studies/${study.slug}`}
                className="group flex flex-col gap-5"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={study.gallery[0]}
                    alt={`${study.title} case study`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="flex items-center gap-2 font-heading text-2xl font-semibold">
                    {study.title}
                    <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </h2>
                  <p className="text-muted-foreground">{study.summary}</p>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
