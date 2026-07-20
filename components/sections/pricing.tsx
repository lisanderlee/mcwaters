import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricing } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section className="section-padding">
      <div className="container-wide flex flex-col gap-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Pricing"
            title="Flexible engagement models"
            description="Whether you need ongoing strategic support or a focused project engagement, there's a model that fits your stage of growth."
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <div className="mx-auto grid w-full max-w-4xl gap-6 md:grid-cols-2">
          {pricing.map((tier, index) => (
            <FadeIn key={tier.title} delay={index * 0.1}>
              <div
                className={cn(
                  "card-surface flex h-full flex-col gap-6 p-8",
                  tier.featured &&
                    "shadow-[0_8px_30px_rgba(43,47,40,0.08)] ring-1 ring-[var(--palette-silk)]"
                )}
              >
                <div className="flex flex-col gap-3">
                  <h3 className="font-heading text-2xl font-normal">
                    {tier.title}
                  </h3>
                  <p className="font-heading text-3xl font-normal text-secondary-foreground">
                    {tier.price}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {tier.description}
                  </p>
                </div>
                <CalendlyButton
                  variant={tier.featured ? "default" : "outline"}
                  className="mt-auto w-full sm:w-auto"
                >
                  {tier.cta}
                </CalendlyButton>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
