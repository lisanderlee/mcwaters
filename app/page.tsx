import { ComingSoonPage } from "@/components/pages/coming-soon-page";
import { FullHomePage } from "@/components/pages/full-home-page";
import { isComingSoon } from "@/lib/coming-soon";

export default function HomePage() {
  if (isComingSoon()) {
    return <ComingSoonPage />;
  }

  return <FullHomePage />;
}
