import type { Metadata } from "next";
import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCalendlyEmbedUrl } from "@/lib/calendly";
import { contact } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a strategy call with Christine Waters to discuss your retail growth goals and opportunities.",
};

export default function ContactPage() {
  const embedUrl = getCalendlyEmbedUrl();

  return (
    <div className="section-padding">
      <div className="container-wide flex flex-col gap-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title={contact.headline}
            description={contact.copy}
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        {embedUrl ? (
          <FadeIn delay={0.1}>
            <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-border/60 bg-card">
              <iframe
                src={embedUrl}
                title="Schedule a strategy call with Christine Waters"
                className="h-[700px] w-full"
              />
            </div>
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <div className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-2xl border border-border/60 bg-card p-10 text-center">
              <p className="text-muted-foreground">
                Calendly scheduling will appear here once configured. Add your
                booking link as{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-sm text-foreground">
                  NEXT_PUBLIC_CALENDLY_URL
                </code>{" "}
                in your environment variables.
              </p>
              <CalendlyButton size="lg">Schedule a Strategy Call</CalendlyButton>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}
