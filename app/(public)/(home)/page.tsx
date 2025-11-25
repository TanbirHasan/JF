import CrowdfundingDashboard from "./sections/crowd-funding";
import ExploreProject from "./sections/explore-project";
import HeroSection from "./sections/hero-section";
import MapSection from "./sections/map";
import PartnersSection from "./sections/partners";
import CategoriesSection from "./sections/project-category";
import ProjectList from "./sections/project-list";
import JamaafundingIntro from "./sections/second-section";
import SolidaritySection from "./sections/solidarity";
import JamaaStatsSection from "./sections/stats";
import HowItWorksSection from "./sections/work-step";

export default function Home() {
  return (
    <>
      <HeroSection />
      <JamaafundingIntro />
      <div className="container-max">
        <ExploreProject />
      </div>
      <ProjectList />
      <CategoriesSection />
      <MapSection />
      <JamaaStatsSection />
      <HowItWorksSection />
      <CrowdfundingDashboard />
      <SolidaritySection />
      <PartnersSection />
    </>
  );
}
