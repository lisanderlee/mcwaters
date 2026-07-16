import { FadeIn } from "@/components/ui/fade-in";
import { trustBarBrands } from "@/lib/content/site";

export function TrustBar() {
  return (
    <section className="border-b border-border/60 bg-secondary/30 py-10">
      <div className="container-wide px-6 sm:px-8 lg:px-12">
        <FadeIn>
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Worked with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustBarBrands.map((brand) => (
              <span
                key={brand}
                className="font-heading text-lg tracking-wide text-foreground/70 sm:text-xl"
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
