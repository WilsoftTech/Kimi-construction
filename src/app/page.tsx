import { HeroSection } from "@/components/sections/home/hero";
import { ServicesSection } from "@/components/sections/home/services";
import { ProjectsSection } from "@/components/sections/home/projects";
import { TestimonialsSection } from "@/components/sections/home/testimonials";
import { ProcessSection } from "@/components/sections/home/process";
import { CTASection } from "@/components/sections/home/cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <ProcessSection />
      <CTASection />
    </>
  );
}