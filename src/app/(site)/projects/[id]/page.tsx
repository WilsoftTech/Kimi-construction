import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { ArrowLeft, MapPin, Calendar } from "lucide-react";

const projects = [
  { id: 1, title: "Horizon Tower", category: "Commercial", location: "New York, USA", year: "2025", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80", description: "A 52-story mixed-use skyscraper featuring premium office spaces and luxury residences.", details: "This iconic tower represents the pinnacle of modern architectural design. Featuring a striking glass facade, state-of-the-art smart building systems, and sustainable energy solutions, Horizon Tower sets a new standard for commercial developments in New York City." },
  { id: 2, title: "Riverside Residences", category: "Residential", location: "London, UK", year: "2024", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80", description: "Luxury waterfront apartments with panoramic city views.", details: "A stunning residential development along the Thames, offering 200+ luxury apartments with floor-to-ceiling windows, private terraces, and world-class amenities including a spa, gym, and 24-hour concierge service." },
  { id: 3, title: "Pacific Highway Extension", category: "Infrastructure", location: "California, USA", year: "2024", image: "https://images.unsplash.com/photo-1541888946425-d81bbd40a9e2?w=1200&q=80", description: "A 15-mile highway expansion improving regional connectivity.", details: "A major infrastructure project that expanded a critical transportation corridor, reducing commute times by 40% and improving safety with smart traffic management systems, noise barriers, and sustainable drainage solutions." },
  { id: 4, title: "Steel Forge Plant", category: "Industrial", location: "Dubai, UAE", year: "2025", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80", description: "State-of-the-art steel manufacturing facility with sustainable design.", details: "A cutting-edge industrial facility featuring automated production lines, robotic welding systems, and a closed-loop water recycling system. The plant achieved LEED Gold certification for its sustainable design." },
  { id: 5, title: "Skyline Medical Center", category: "Commercial", location: "Chicago, USA", year: "2024", image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=1200&q=80", description: "A 500-bed hospital with advanced medical technology integration.", details: "A world-class medical facility designed with patient-centered care in mind. Features include robotic surgery suites, AI-powered diagnostic centers, healing gardens, and a helipad for emergency air transport." },
  { id: 6, title: "Green Valley Community", category: "Residential", location: "Toronto, Canada", year: "2025", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80", description: "Sustainable residential community with 200+ eco-friendly homes.", details: "A pioneering sustainable community featuring net-zero energy homes, community solar gardens, electric vehicle charging infrastructure, and extensive green spaces. The development serves as a model for future eco-communities." },
];

export default async function ProjectPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const project = projects.find((p) => p.id === Number(params.id));
  if (!project) notFound();

  return (
    <>
      <section className="relative pt-32 pb-16 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <Link href="/projects" className="inline-flex items-center gap-2 text-gray-400 hover:text-accent transition-colors mb-8">
            <ArrowLeft size={18} /> Back to Projects
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-semibold tracking-wider uppercase text-sm">{project.category}</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">{project.title}</h1>
              <div className="flex items-center gap-4 text-gray-400 mb-6">
                <span className="flex items-center gap-1"><MapPin size={16} />{project.location}</span>
                <span className="flex items-center gap-1"><Calendar size={16} />{project.year}</span>
              </div>
              <p className="text-gray-300 leading-relaxed">{project.details}</p>
            </div>
            <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}