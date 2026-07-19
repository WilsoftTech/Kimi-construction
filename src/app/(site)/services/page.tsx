import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Building2, Home, Road, Building, PaintBucket, PenTool, Cog, ClipboardCheck, Mountain, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  { icon: Building2, title: "Commercial Construction", description: "Corporate headquarters, retail spaces, mixed-use developments, and commercial complexes built to the highest standards of quality and efficiency.", features: ["Office Buildings", "Retail Spaces", "Mixed-Use Developments", "Hotels & Resorts", "Medical Facilities"] },
  { icon: Home, title: "Residential Construction", description: "Luxury homes, apartment complexes, and residential communities designed for modern living with premium finishes.", features: ["Luxury Homes", "Apartment Complexes", "Gated Communities", "Townhouses", "Smart Homes"] },
  { icon: Road, title: "Road Construction", description: "Highways, roads, and transportation infrastructure built with durability and safety as top priorities.", features: ["Highways", "Urban Roads", "Tunnels", "Roundabouts", "Parking Structures"] },
  { icon: Mountain, title: "Bridge Construction", description: "Structural bridges, overpasses, and elevated roadways engineered for longevity and aesthetic appeal.", features: ["Suspension Bridges", "Beam Bridges", "Arch Bridges", "Overpasses", "Pedestrian Bridges"] },
  { icon: Building, title: "Steel Structures", description: "Industrial steel frameworks, towers, and structural systems for commercial and industrial applications.", features: ["Steel Frameworks", "Industrial Sheds", "Transmission Towers", "Stadiums", "Warehouses"] },
  { icon: PaintBucket, title: "Renovations & Restorations", description: "Historic restorations, modern retrofits, and complete interior renovations that breathe new life into existing structures.", features: ["Historic Restoration", "Modern Retrofits", "Interior Renovation", "Facade Upgrades", "Structural Repairs"] },
  { icon: PenTool, title: "Architecture & Design", description: "Innovative design solutions from concept development through construction documents, blending form with function.", features: ["Concept Design", "3D Visualization", "Construction Documents", "Interior Design", "Landscape Design"] },
  { icon: Cog, title: "Engineering Services", description: "Comprehensive structural, civil, and MEP engineering services using cutting-edge technology and analysis.", features: ["Structural Engineering", "Civil Engineering", "MEP Engineering", "Geotechnical", "Environmental"] },
  { icon: ClipboardCheck, title: "Project Management", description: "End-to-end project oversight ensuring quality, timelines, and budgets are met with precision.", features: ["Planning & Scheduling", "Cost Management", "Quality Control", "Risk Management", "Safety Compliance"] },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <SectionHeading
            subtitle="Our Services"
            title="Comprehensive Construction Solutions"
            description="From concept to completion, we offer a full spectrum of construction and engineering services to bring your vision to life."
            light
          />
        </Container>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <Container>
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={service.title} className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}>
                <div className="flex-1">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary dark:text-white mb-4">{service.title}</h2>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">{service.description}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <div className="relative h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5 border border-gray-100 dark:border-white/5 flex items-center justify-center">
                    <service.icon className="w-32 h-32 text-accent/20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}