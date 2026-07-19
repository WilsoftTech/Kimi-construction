import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { MapPin, Clock, Briefcase, ArrowRight } from "lucide-react";

const positions = [
  { title: "Senior Structural Engineer", department: "Engineering", location: "New York, USA", type: "Full-time", description: "Lead structural design and analysis for major commercial and infrastructure projects." },
  { title: "Project Manager", department: "Project Management", location: "London, UK", type: "Full-time", description: "Oversee construction projects from inception to completion, ensuring quality and timelines." },
  { title: "Architectural Designer", department: "Architecture", location: "Dubai, UAE", type: "Full-time", description: "Create innovative architectural designs and detailed construction documents." },
  { title: "Safety Officer", department: "Safety", location: "New York, USA", type: "Full-time", description: "Implement and enforce safety protocols across all construction sites." },
  { title: "Civil Engineer", department: "Engineering", location: "London, UK", type: "Full-time", description: "Design and oversee infrastructure projects including roads and bridges." },
  { title: "Interior Designer", department: "Design", location: "Dubai, UAE", type: "Contract", description: "Develop interior concepts and finishes for luxury residential and commercial spaces." },
];

export default function CareersPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <SectionHeading subtitle="Careers" title="Join Our Team" description="Build your career with KIMI Construction. We're looking for talented individuals who share our passion for excellence." light />
        </Container>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {positions.map((position) => (
              <div key={position.title} className="p-8 rounded-2xl border border-gray-100 dark:border-white/5 hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary dark:text-white mb-1 group-hover:text-accent transition-colors">{position.title}</h3>
                    <p className="text-sm text-gray-500">{position.department}</p>
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-accent/10 text-accent">{position.type}</span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{position.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><MapPin size={12} />{position.location}</span>
                  <span className="flex items-center gap-1"><Briefcase size={12} />{position.type}</span>
                </div>
                <Link href={`/careers/${position.title.toLowerCase().replace(/\s+/g, "-")}`} className="inline-flex items-center gap-1 text-sm font-medium text-accent group/link">
                  Apply Now <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}