import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectsSection } from "@/components/sections/home/projects";

export default function ProjectsPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <SectionHeading
            subtitle="Our Portfolio"
            title="Our Projects"
            description="Explore our complete portfolio of iconic projects that showcase our expertise across commercial, residential, and infrastructure sectors."
            light
          />
        </Container>
      </section>
      <ProjectsSection />
    </>
  );
}