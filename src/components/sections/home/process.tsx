"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ClipboardList, PenTool, HardHat, ShieldCheck, Paintbrush, Key } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Consultation", description: "We begin with understanding your vision, requirements, and budget through in-depth consultation.", year: "Phase 1" },
  { icon: PenTool, title: "Design & Planning", description: "Our architects create detailed plans, 3D renderings, and structural blueprints for approval.", year: "Phase 2" },
  { icon: HardHat, title: "Construction", description: "Skilled teams execute the build with precision, using premium materials and advanced techniques.", year: "Phase 3" },
  { icon: ShieldCheck, title: "Quality Control", description: "Rigorous inspections ensure every detail meets our exacting standards and safety requirements.", year: "Phase 4" },
  { icon: Paintbrush, title: "Finishing", description: "Interior fit-out, landscaping, and final touches transform the structure into a masterpiece.", year: "Phase 5" },
  { icon: Key, title: "Handover", description: "We deliver your completed project with full documentation, warranties, and ongoing support.", year: "Phase 6" },
];

export function ProcessSection() {
  return (
    <section className="relative py-24 lg:py-32 bg-white dark:bg-dark-bg overflow-hidden">
      <Container>
        <SectionHeading
          subtitle="Our Process"
          title="How We Build Excellence"
          description="A proven methodology that ensures every project is delivered on time, on budget, and beyond expectations."
        />

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent hidden lg:block" />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-start gap-8 lg:gap-16`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : ""}`}>
                  <div className="bg-white dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
                    <span className="text-xs font-semibold tracking-widest text-accent uppercase mb-2 block">
                      {step.year}
                    </span>
                    <h3 className="text-2xl font-bold text-primary dark:text-white mb-3">{step.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-accent border-4 border-white dark:border-dark-bg flex items-center justify-center z-10 shadow-glow">
                  <step.icon className="w-5 h-5 text-white" />
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}