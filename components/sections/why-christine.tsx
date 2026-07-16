import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { whyChristine } from "@/lib/content/site";

export function WhyChristine() {
  return (
    <section className="section-padding">
      <div className="container-wide grid gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeIn>
          <SectionHeading
            eyebrow="Why Christine"
            title={whyChristine.headline}
            description={whyChristine.copy}
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {whyChristine.highlights.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-border/60 bg-card px-5 py-4 text-sm text-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
