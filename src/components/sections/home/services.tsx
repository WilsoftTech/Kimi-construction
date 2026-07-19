"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Home, Road, Building, PaintBucket, PenTool, Cog, ClipboardCheck, Mountain } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

const services = [
  { icon: Building2, title: "Commercial", description: "Corporate headquarters, retail spaces, and mixed-use developments.", color: "from-blue-500/20 to-blue-600/10" },
  { icon: Home, title: "Residential", description: "Luxury homes, apartment complexes, and residential communities.", color: "from-emerald-500/20 to-emerald-600/10" },
  { icon: Road, title: "Road Construction", description: "Highways, bridges, tunnels, and transportation infrastructure.", color: "from-amber-500/20 to-amber-600/10" },
  { icon: Mountain, title: "Bridge Engineering", description: "Structural bridges, overpasses, and elevated roadways.", color: "from-purple-500/20 to-purple-600/10" },
  { icon: Building, title: "Steel Structures", description: "Industrial steel frameworks, towers, and structural systems.", color: "from-red-500/20 to-red-600/10" },
  { icon: PaintBucket, title: "Renovations", description: "Historic restorations, modern retrofits, and interior remodels.", color: "from-pink-500/20 to-pink-600/10" },
  { icon: PenTool, title: "Architecture", description: "Innovative design solutions from concept to construction documents.", color: "from-indigo-500/20 to-indigo-600/10" },
  { icon: Cog, title: "Engineering", description: "Structural, civil, MEP engineering with cutting-edge technology.", color: "from-cyan-500/20 to-cyan-600/10" },
  { icon: ClipboardCheck, title: "Project Management", description: "End-to-end project oversight ensuring quality and timelines.", color: "from-orange-500/20 to-orange-600/10" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function ServicesSection() {
  return (
    <section className="relative py-24 lg:py-32 bg-white dark:bg-dark-bg overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
      </div>
      <Container>
        <SectionHeading
          subtitle="Our Services"
          title="Comprehensive Construction Solutions"
          description="From groundbreaking to grand opening, we deliver excellence across every discipline of construction and engineering."
        />
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-white/[0.02] p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary dark:text-white mb-3">{service.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{service.description}</p>
              </div>
              <div className="relative z-10 mt-6 pt-4 border-t border-gray-100 dark:border-white/5">
                <Link
                  href={`/services/${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors group/link"
                >
                  Learn More
                  <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}