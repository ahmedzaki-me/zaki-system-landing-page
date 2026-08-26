import { About } from "./Sections/about";

import { Faq } from "./Sections/faq";
import { FinalCta } from "./Sections/final-cta";
import { Hero } from "./Sections/hero/hero";
import { HowItWorks } from "./Sections/how-it-works";
import { Pricing } from "@/features/pricing/components/pricing";
import { Tutorials } from "@/features/youtube/components/tutorials";
import { UsagePolicy } from "./Sections/usage-policy";

import { Customers } from "@/features/tenants";
import { DemoStores } from "@/features/tenants";

export async function LandingPage() {
  return (
    <main>
      <Hero />
      <About />
      <DemoStores />
      <Customers />
      <Tutorials />
      <HowItWorks />
      <Pricing />
      <UsagePolicy />
      <Faq />
      <FinalCta />
    </main>
  );
}
