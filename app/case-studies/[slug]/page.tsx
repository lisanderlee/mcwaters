import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { caseStudies, getCaseStudy } from "@/lib/content/site";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.title} Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  return (
    <div className="section-padding">
      <div className="container-narrow flex flex-col gap-16">
        <FadeIn>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            All case studies
          </Link>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="flex flex-col gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Case Study
            </p>
            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              {study.title}
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              {study.summary}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
            <Image
              src={study.gallery[0]}
              alt={`${study.title} hero`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn delay={0.15}>
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-2xl font-semibold">Challenge</h2>
              <p className="leading-relaxed text-muted-foreground">
                {study.challenge}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-2xl font-semibold">Approach</h2>
              <p className="leading-relaxed text-muted-foreground">
                {study.approach}
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.25}>
          <div className="flex flex-col gap-6">
            <h2 className="font-heading text-2xl font-semibold">Results</h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {study.results.map((result) => (
                <li
                  key={result}
                  className="rounded-xl border border-border/60 bg-card px-5 py-4 text-sm leading-relaxed"
                >
                  {result}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="flex flex-col gap-6">
            <h2 className="font-heading text-2xl font-semibold">Gallery</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {study.gallery.map((image, index) => (
                <div
                  key={image}
                  className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted"
                >
                  <Image
                    src={image}
                    alt={`${study.title} gallery image ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.35}>
          <CalendlyButton size="lg">Book a Strategy Call</CalendlyButton>
        </FadeIn>
      </div>
    </div>
  );
}
