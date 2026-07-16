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
                  "flex h-full flex-col gap-6 rounded-2xl border p-8",
                  tier.featured
                    ? "border-primary/30 bg-white shadow-md ring-1 ring-primary/10"
                    : "border-border bg-white shadow-sm"
                )}
              >
                <div className="flex flex-col gap-3">
                  <h3 className="font-heading text-2xl font-semibold">
                    {tier.title}
                  </h3>
                  <p className="font-heading text-3xl font-semibold text-primary">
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
