import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { caseStudies } from "@/lib/content/site";

export function FeaturedWork() {
  return (
    <section className="section-padding surface-accent">
      <div className="container-wide flex flex-col gap-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Featured Work"
            title="Brands that trust Christine's retail expertise"
            description="Case studies spanning product development, merchandising, marketplace growth, and brand partnerships."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <FadeIn key={study.slug} delay={index * 0.08}>
              <Link href={`/case-studies/${study.slug}`} className="group block">
                <Card className="overflow-hidden border-border bg-white shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
                  <div className="relative aspect-[16/10] bg-muted">
                    <Image
                      src={study.gallery[0]}
                      alt={`${study.title} case study`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between font-heading text-2xl font-semibold">
                      {study.title}
                      <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </CardTitle>
                    <CardDescription className="text-base">
                      {study.summary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      View case study
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground"
          >
            View all case studies
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
