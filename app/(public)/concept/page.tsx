import CrowdfundingDashboard from "../(home)/sections/crowd-funding";
import PartnersSection from "../(home)/sections/partners";
import SolidaritySection from "../(home)/sections/solidarity";
import HowItWorksSection from "../(home)/sections/work-step";
import JamaafundingHero from "./sections/hero";

export default async function Concept() {
  return (
    <div className="">
      <JamaafundingHero />
      <HowItWorksSection />
      <CrowdfundingDashboard />
      <SolidaritySection />
      <PartnersSection />
    </div>
  );
}
