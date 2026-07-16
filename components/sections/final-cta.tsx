import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { finalCta } from "@/lib/content/site";

export function FinalCta() {
  return (
    <section className="section-padding border-t border-border/60">
      <div className="container-narrow">
        <FadeIn>
          <div className="flex flex-col items-center gap-6 text-center">
            <h2 className="font-heading max-w-2xl text-3xl leading-tight font-normal tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {finalCta.headline}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {finalCta.copy}
            </p>
            <CalendlyButton size="lg">{finalCta.cta}</CalendlyButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
