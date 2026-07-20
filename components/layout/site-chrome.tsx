import { ComingSoonFooter } from "@/components/layout/coming-soon-footer";
import { ComingSoonHeader } from "@/components/layout/coming-soon-header";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { isComingSoon } from "@/lib/coming-soon";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  if (isComingSoon()) {
    return (
      <>
        <ComingSoonHeader />
        <main className="flex-1">{children}</main>
        <ComingSoonFooter />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
