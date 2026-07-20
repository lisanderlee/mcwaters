import Link from "next/link";
import { siteConfig } from "@/lib/content/site";

export function ComingSoonHeader() {
  return (
    <header className="border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container-wide flex h-16 items-center justify-center px-6 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="font-heading text-xl font-normal tracking-tight text-foreground"
        >
          {siteConfig.name}
        </Link>
      </div>
    </header>
  );
}
