import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/content/site";

export function Testimonials() {
  return (
    <section className="section-padding surface-muted">
      <div className="container-wide flex flex-col gap-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Testimonials"
            title="What clients say"
            description="Reserved space for founder testimonials, brand logos, metrics, and LinkedIn recommendations."
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.author} delay={index * 0.08}>
              <Card className="h-full border-border bg-white shadow-sm">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">
                    Placeholder
                  </Badge>
                  <CardDescription className="pt-4 text-base leading-relaxed text-foreground/80">
                    &ldquo;{testimonial.quote}&rdquo;
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
