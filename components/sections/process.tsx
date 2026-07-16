import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/content/site";

export function Process() {
  return (
    <section className="section-padding">
      <div className="container-wide flex flex-col gap-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Process"
            title="A proven path from discovery to scale"
            description="Every engagement follows a structured approach designed to move quickly while building lasting retail foundations."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <FadeIn key={step.step} delay={index * 0.08}>
              <div className="flex h-full flex-col gap-4 rounded-xl border border-border bg-white p-6 shadow-sm">
                <span className="font-heading text-3xl font-semibold text-primary/80">
                  {step.step}
                </span>
                <h3 className="font-heading text-xl font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
