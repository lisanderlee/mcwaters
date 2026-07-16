import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { navLinks, siteConfig } from "@/lib/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container-wide section-padding !py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="font-heading text-xl font-semibold tracking-tight text-foreground"
            >
              {siteConfig.name}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Retail consulting for founders, consumer brands, marketplaces,
              and retailers.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Navigate
            </p>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Connect
            </p>
            <Link
              href={siteConfig.linkedInUrl}
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              LinkedIn
            </Link>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-xs text-muted-foreground">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
