import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { problem } from "@/lib/content/site";

export function Problem() {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <FadeIn>
          <SectionHeading
            title={problem.headline}
            description={problem.copy}
            align="center"
            className="mx-auto"
          />
        </FadeIn>
      </div>
    </section>
  );
}
