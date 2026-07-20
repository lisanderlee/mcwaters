import { siteConfig } from "@/lib/content/site";

export function ComingSoonFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container-wide px-6 py-8 text-center sm:px-8 lg:px-12">
        <p className="text-xs text-muted-foreground">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
