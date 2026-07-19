"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BuildingScene } from "@/components/three/building-scene";
import gsap from "gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const textEl = textRef.current;
      const statsEl = statsRef.current;
      if (!textEl || !statsEl) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        textEl.querySelectorAll(".reveal-text"),
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2 }
      );
      tl.fromTo(
        textEl.querySelectorAll(".reveal-btn"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
        "-=0.3"
      );
      tl.fromTo(
        statsEl.querySelectorAll(".stat-item"),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
        "-=0.2"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-dark-bg"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <BuildingScene />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-bg/90 via-dark-bg/50 to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-dark-bg/30 z-[1]" />

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl" ref={textRef}>
            <div className="overflow-hidden mb-4">
              <span className="reveal-text inline-block text-accent font-semibold tracking-[0.2em] uppercase text-sm">
                {`Building Tomorrow's Landmarks Today`}
              </span>
            </div>
            <div className="overflow-hidden mb-2">
              <h1 className="reveal-text text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight">
                We Build the
              </h1>
            </div>
            <div className="overflow-hidden mb-6">
              <h1 className="reveal-text text-5xl sm:text-6xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
                <span className="gradient-text">Future</span>
              </h1>
            </div>
            <div className="overflow-hidden mb-8">
              <p className="reveal-text text-lg sm:text-xl text-gray-400 max-w-xl leading-relaxed">
                From concept to completion, we deliver architectural excellence
                that defines skylines and transforms communities worldwide.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 reveal-btn">
              <Link href="/projects">
                <Button
                  variant="accent"
                  size="xl"
                  className="group"
                >
                  View Our Projects
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  size="xl"
                  className="border-white/20 text-white hover:bg-white/10 hover:text-white"
                >
                  <Play className="mr-2" size={20} />
                  Watch Film
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 sm:grid-cols-4 gap-8 mt-16 lg:mt-24 pt-12 border-t border-white/10"
          >
            {[
              { value: "500+", label: "Projects Completed" },
              { value: "25+", label: "Years Experience" },
              { value: "200+", label: "Expert Engineers" },
              { value: "50+", label: "Awards Won" },
            ].map((stat) => (
              <div key={stat.label} className="stat-item">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent to-transparent animate-pulse" />
      </div>
    </section>
  );
}