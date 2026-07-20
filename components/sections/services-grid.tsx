"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/content/site";

export function ServicesGrid() {
  return (
    <section className="section-padding surface-accent">
      <div className="container-wide flex flex-col gap-12">
        <FadeIn>
          <SectionHeading
            eyebrow="Services"
            title="Strategic support across the full retail lifecycle"
            description="From product concept to marketplace scale, Christine partners with brands at every stage of growth."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.slug} delay={index * 0.08}>
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <Card className="card-surface h-full transition-shadow hover:shadow-[0_4px_20px_rgba(43,47,40,0.07)]">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl font-normal">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {service.summary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                      {service.items.slice(0, 4).map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-foreground/40">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
          >
            View all services
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
