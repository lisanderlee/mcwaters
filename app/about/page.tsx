import type { Metadata } from "next";
import Image from "next/image";
import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { about, whyChristine } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Christine Waters — 14+ years helping consumer brands transform ideas into profitable products and scalable retail businesses.",
};

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-wide grid gap-16 lg:grid-cols-2 lg:gap-20">
        <FadeIn>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
            <Image
              src="/images/about-placeholder.svg"
              alt="Christine Waters portrait placeholder"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </FadeIn>

        <div className="flex flex-col gap-10">
          <FadeIn>
            <SectionHeading
              eyebrow="About"
              title={about.headline}
            />
          </FadeIn>

          <FadeIn delay={0.1} className="flex flex-col gap-5">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Expertise
              </p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {whyChristine.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-white px-4 py-3 text-sm shadow-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <CalendlyButton size="lg">Book a Strategy Call</CalendlyButton>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
