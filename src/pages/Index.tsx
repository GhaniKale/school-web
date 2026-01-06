import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickStats } from "@/components/home/QuickStats";
import { FeaturedPrograms } from "@/components/home/FeaturedPrograms";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { LatestNews } from "@/components/home/LatestNews";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <QuickStats />
      <FeaturedPrograms />
      <FacilitiesSection />
      <LatestNews />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
