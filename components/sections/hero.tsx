"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CalendlyButton } from "@/components/ui/calendly-button";
import { FadeIn } from "@/components/ui/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { hero } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const handleScroll = () => {
      const offset = window.scrollY * 0.15;
      gsap.to(image, { y: offset, duration: 0.3, ease: "power1.out" });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="section-padding surface-accent border-b border-border">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="flex flex-col gap-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Retail Growth Partner
            </p>
            <h1 className="font-heading text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
            <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {hero.copy.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <CalendlyButton size="lg">{hero.primaryCta}</CalendlyButton>
              <Link
                href={hero.secondaryHref}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                {hero.secondaryCta}
                <ArrowRight data-icon="inline-end" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="relative">
            <div
              ref={imageRef}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-border"
            >
              <Image
                src="/images/hero-placeholder.svg"
                alt="Editorial retail consulting placeholder"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
