import { Hero } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats";
import { AboutSection } from "@/components/sections/about";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { ProgramsSection } from "@/components/sections/programs";
import { ResearchSection } from "@/components/sections/research";
import { DepartmentsSection } from "@/components/sections/departments";
import { HistoryTeaserSection } from "@/components/sections/history-teaser";
import { EventsSection } from "@/components/sections/events";
import { AdmissionsCtaSection } from "@/components/sections/admissions-cta";
import { UniversityGuideMapSection } from "@/components/sections/whisper-map";
import { NewsSection } from "@/components/sections/news";
import { VCMessageSection } from "@/components/sections/vc-message";
import { TabsList } from "@/components/sections/tabs-list";
import { QuickAccessSection } from "@/components/sections/quick-access";
import { GallerySection } from "@/components/sections/gallery";
import { LifeSection } from "@/components/sections/life";
import { AlumniSection } from "@/components/sections/alumni";
import { RankingSection } from "@/components/sections/ranking";
import { PartnersSection } from "@/components/sections/partners";
import { FaqSection } from "@/components/sections/faq";

export default function HomePage() {
  return (
    <div className="home-page relative">
      <Hero />
      <AboutSection />
      <WhyChooseSection />
      <ProgramsSection />
      <ResearchSection />
      <StatsSection />
      <DepartmentsSection />
      <HistoryTeaserSection />
      <EventsSection />
      <AdmissionsCtaSection />
      <UniversityGuideMapSection />
      <NewsSection />
      <VCMessageSection />
      <TabsList />
      <QuickAccessSection />
      <GallerySection />
      <LifeSection />
      <AlumniSection />
      <RankingSection />
      <PartnersSection />
      <FaqSection />
    </div>
  );
}
