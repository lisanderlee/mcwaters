import type { Metadata } from "next";
import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product development, buying & merchandising, marketplace strategy, brand partnerships, and e-commerce diagnostics for consumer brands.",
};

export default function ServicesPage() {
  return (
    <div className="section-padding">
      <div className="container-wide flex flex-col gap-16">
        <FadeIn>
          <SectionHeading
            eyebrow="Services"
            title="End-to-end retail consulting"
            description="Christine partners with founders and leadership teams across product, merchandising, marketplace, and e-commerce—bringing practical guidance built from years inside high-growth consumer brands."
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <div className="flex flex-col gap-12">
          {services.map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.05}>
              <article
                id={service.slug}
                className="grid gap-8 border-t border-border/60 pt-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16"
              >
                <div className="flex flex-col gap-4">
                  <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {service.summary}
                  </p>
                  <CalendlyButton variant="outline" size="sm" className="w-fit">
                    Get started
                  </CalendlyButton>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground/90 shadow-sm"
                    >
                      <span className="text-muted-foreground">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
