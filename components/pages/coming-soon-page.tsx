import Link from "next/link";
import { Mail } from "lucide-react";
import { comingSoonContactEmail } from "@/lib/coming-soon";
import { siteConfig } from "@/lib/content/site";

export function ComingSoonPage() {
  return (
    <section className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-6 py-20 text-center sm:px-8">
      <div className="flex max-w-xl flex-col items-center gap-8">
        <p className="eyebrow-label">Coming Soon</p>

        <div className="flex flex-col gap-4">
          <h1 className="font-heading text-4xl font-normal tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Developing premium lifestyle products for creators and influencers
            that turn audiences into loyal customers.
          </p>
        </div>

        <div className="card-surface flex w-full flex-col items-center gap-3 px-8 py-6 sm:px-10">
          <p className="text-sm text-muted-foreground">Get in touch</p>
          <Link
            href={`mailto:${comingSoonContactEmail}`}
            className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-secondary-foreground"
          >
            <Mail className="size-4" />
            {comingSoonContactEmail}
          </Link>
        </div>
      </div>
    </section>
  );
}
