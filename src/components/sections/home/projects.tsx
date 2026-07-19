"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const categories = ["All", "Commercial", "Residential", "Infrastructure", "Industrial"];

const projects = [
  {
    id: 1,
    title: "Horizon Tower",
    category: "Commercial",
    location: "New York, USA",
    year: "2025",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "A 52-story mixed-use skyscraper featuring premium office spaces and luxury residences.",
    size: "large",
  },
  {
    id: 2,
    title: "Riverside Residences",
    category: "Residential",
    location: "London, UK",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "Luxury waterfront apartments with panoramic city views.",
    size: "medium",
  },
  {
    id: 3,
    title: "Pacific Highway Extension",
    category: "Infrastructure",
    location: "California, USA",
    year: "2024",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    description: "A 15-mile highway expansion improving regional connectivity.",
    size: "medium",
  },
  {
    id: 4,
    title: "Steel Forge Plant",
    category: "Industrial",
    location: "Dubai, UAE",
    year: "2025",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    description: "State-of-the-art steel manufacturing facility with sustainable design.",
    size: "large",
  },
  {
    id: 5,
    title: "Skyline Medical Center",
    category: "Commercial",
    location: "Chicago, USA",
    year: "2024",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80",
    description: "A 500-bed hospital with advanced medical technology integration.",
    size: "medium",
  },
  {
    id: 6,
    title: "Green Valley Community",
    category: "Residential",
    location: "Toronto, Canada",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    description: "Sustainable residential community with 200+ eco-friendly homes.",
    size: "medium",
  },
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="relative py-24 lg:py-32 bg-gray-50 dark:bg-dark-bg overflow-hidden">
      <Container>
        <SectionHeading
          subtitle="Our Portfolio"
          title="Featured Projects"
          description="Explore our most iconic projects that showcase our expertise in delivering architectural excellence worldwide."
        />

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                activeCategory === cat
                  ? "bg-accent text-white shadow-glow"
                  : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={cn(
                  "group relative overflow-hidden rounded-2xl bg-white dark:bg-white/[0.02] border border-gray-100 dark:border-white/5",
                  project.size === "large" && "md:col-span-2 md:row-span-1"
                )}
              >
                <div className="relative h-64 lg:h-72 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-accent/90 text-white text-xs font-semibold rounded-lg">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-primary dark:text-white mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {project.year}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/projects/${project.id}`}
                  className="absolute inset-0"
                  aria-label={`View ${project.title} project details`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-light transition-colors group"
          >
            View All Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Container>
    </section>
  );
}