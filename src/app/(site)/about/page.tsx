import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Building2, Users, Award, Globe, Target, Eye } from "lucide-react";

const values = [
  { icon: Target, title: "Mission", description: "To deliver exceptional construction projects that exceed client expectations through innovation, quality craftsmanship, and sustainable practices." },
  { icon: Eye, title: "Vision", description: "To be the world's most trusted construction partner, shaping skylines and communities for generations to come." },
  { icon: Award, title: "Excellence", description: "We pursue perfection in every detail, from material selection to final finishes, ensuring world-class quality." },
  { icon: Users, title: "People First", description: "Our team of expert engineers, architects, and craftsmen are our greatest asset, driving innovation and excellence." },
  { icon: Globe, title: "Sustainability", description: "We integrate eco-friendly practices and green technologies into every project, building a better future." },
  { icon: Building2, title: "Innovation", description: "Leveraging cutting-edge technology, BIM, and advanced construction methods to deliver superior results." },
];

const team = [
  { name: "John Kimani", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Sarah Williams", role: "Chief Architect", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80" },
  { name: "Michael Chen", role: "VP of Engineering", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { name: "Emily Rodriguez", role: "Head of Projects", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <SectionHeading
            subtitle="About Us"
            title="Building Excellence Since 2000"
            description="With over two decades of experience, KIMI Construction has established itself as a leader in the construction industry, delivering iconic projects across the globe."
            light
          />
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white dark:bg-dark-bg border-b border-gray-100 dark:border-white/5">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "25+", label: "Years Experience" },
              { value: "200+", label: "Expert Engineers" },
              { value: "50+", label: "Awards Won" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-accent mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-24 bg-white dark:bg-dark-bg">
        <Container>
          <SectionHeading
            subtitle="Our Values"
            title="What Drives Us"
            description="Our core principles guide every decision, every project, and every relationship we build."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <div key={value.title} className="p-8 rounded-2xl border border-gray-100 dark:border-white/5 hover:shadow-xl transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <value.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary dark:text-white mb-3">{value.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-24 bg-gray-50 dark:bg-dark-bg">
        <Container>
          <SectionHeading
            subtitle="Leadership"
            title="Meet Our Team"
            description="The visionaries and experts driving our success."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-2xl overflow-hidden border-2 border-gray-100 dark:border-white/5 group-hover:border-accent/30 transition-colors">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-lg font-bold text-primary dark:text-white">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}