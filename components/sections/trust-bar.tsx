import { FadeIn } from "@/components/ui/fade-in";
import { trustBarBrands } from "@/lib/content/site";

export function TrustBar() {
  return (
    <section className="border-b border-border bg-card py-10">
      <div className="container-wide px-6 sm:px-8 lg:px-12">
        <FadeIn>
          <p className="eyebrow-label mb-6 text-center">
            Worked with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustBarBrands.map((brand) => (
              <span
                key={brand}
                className="font-heading text-lg font-normal tracking-wide text-muted-foreground sm:text-xl"
              >
                {brand}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
