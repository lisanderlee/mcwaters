import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getCalendlyUrl } from "@/lib/calendly";
import { cn } from "@/lib/utils";

type CalendlyButtonProps = {
  children: React.ReactNode;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg";
  className?: string;
};

export function CalendlyButton({
  children,
  variant = "default",
  size = "default",
  className,
}: CalendlyButtonProps) {
  const calendlyUrl = getCalendlyUrl();
  const classes = cn(buttonVariants({ variant, size }), className);

  if (calendlyUrl) {
    return (
      <a
        href={calendlyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        <ArrowUpRight data-icon="inline-end" />
      </a>
    );
  }

  return (
    <Link href="/contact" className={classes}>
      {children}
      <ArrowUpRight data-icon="inline-end" />
    </Link>
  );
}
