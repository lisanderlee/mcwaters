import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { finalCta } from "@/lib/content/site";

export function FinalCta() {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <FadeIn>
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-border bg-gradient-to-br from-[var(--palette-hint)] via-card to-[color-mix(in_srgb,var(--palette-hint)_80%,var(--palette-olive)_20%)] px-8 py-14 text-center shadow-[0_8px_30px_rgba(43,47,40,0.06)] sm:px-12 sm:py-16">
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
