import SiteShell from "@/components/SiteShell";
import PricingCards from "@/components/PricingCards";
import TrustBadges from "@/components/TrustBadges";
import FAQ from "@/components/FAQ";
import PricingCTA from "@/components/PricingCTA";

export const metadata = {
  title: "Pricing - Spellez",
  description: "Choose the perfect plan for your family. Fun spelling adventures with progress tracking and multiple child profiles.",
};

export default function PricingPage() {
  return (
    <SiteShell tone="lilac">
      <div className="flex flex-col">
        <PricingCards />
        <TrustBadges />
        <FAQ />
        <PricingCTA />
      </div>
    </SiteShell>
  );
}
