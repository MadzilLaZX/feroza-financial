import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { ServicesOverview } from "@/components/sections/services-overview";
import { TaxSection } from "@/components/sections/tax";
import { BusinessSection } from "@/components/sections/business";
import { InsuranceSection } from "@/components/sections/insurance";
import { WhoWeHelp } from "@/components/sections/who-we-help";
import { HowItWorks } from "@/components/sections/how-it-works";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Location } from "@/components/sections/location";
import { FinalCta } from "@/components/sections/final-cta";
import { localBusinessJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: localBusinessJsonLd() }} />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Trust />
        <ServicesOverview />
        <TaxSection />
        <BusinessSection />
        <InsuranceSection />
        <WhoWeHelp />
        <HowItWorks />
        <About />
        <Testimonials />
        <Faq />
        <Location />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
