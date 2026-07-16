import { FAQ } from "@/components/sections/faq";
import { FeaturedWork } from "@/components/sections/featured-work";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { Problem } from "@/components/sections/problem";
import { Process } from "@/components/sections/process";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBar } from "@/components/sections/trust-bar";
import { WhyChristine } from "@/components/sections/why-christine";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Problem />
      <ServicesGrid />
      <WhyChristine />
      <FeaturedWork />
      <Process />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCta />
    </>
  );
}
