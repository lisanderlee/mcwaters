import { FadeIn } from "@/components/ui/fade-in";
import { trustBarBrands } from "@/lib/content/site";

export function TrustBar() {
  return (
    <section className="border-b border-border bg-white py-10">
      <div className="container-wide px-6 sm:px-8 lg:px-12">
        <FadeIn>
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Worked with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustBarBrands.map((brand) => (
              <span
                key={brand}
                className="text-base font-medium tracking-tight text-slate-600 sm:text-lg"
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
