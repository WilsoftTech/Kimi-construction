"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  { q: "What types of projects does KIMI Construction undertake?", a: "We handle a wide range of projects including commercial buildings, residential complexes, infrastructure (roads, bridges), industrial facilities, renovations, and interior fit-outs. Our expertise spans across all construction sectors." },
  { q: "How long does a typical construction project take?", a: "Project timelines vary based on scope and complexity. A residential project may take 6-12 months, while large commercial developments can take 18-36 months. We provide detailed timelines during the planning phase." },
  { q: "Do you offer free consultations and quotes?", a: "Yes, we offer complimentary initial consultations to discuss your project requirements. Following the consultation, we provide a detailed proposal and quote with no obligation." },
  { q: "What is your project management approach?", a: "We assign a dedicated project manager to every project who serves as your single point of contact. We use advanced project management software, regular progress meetings, and transparent reporting to ensure smooth delivery." },
  { q: "Are you licensed and insured?", a: "Yes, KIMI Construction is fully licensed, bonded, and insured across all jurisdictions we operate in. We maintain comprehensive liability insurance and workers' compensation coverage." },
  { q: "Do you handle permits and regulatory approvals?", a: "Absolutely. Our team manages all necessary permits, zoning approvals, and regulatory compliance requirements, ensuring your project meets all local building codes and regulations." },
  { q: "What sustainability practices do you follow?", a: "We integrate sustainable construction practices including energy-efficient designs, green building materials, waste reduction programs, and LEED certification processes for qualifying projects." },
  { q: "How do you ensure quality control?", a: "We implement rigorous quality control protocols at every stage, including material testing, structural inspections, third-party audits, and final walkthroughs to ensure every detail meets our standards." },
  { q: "Can I visit ongoing construction sites?", a: "Yes, we arrange supervised site visits for clients to observe progress firsthand. Safety is our priority, so all visitors must follow our safety protocols and wear appropriate protective equipment." },
  { q: "What warranty do you offer on your work?", a: "We stand behind our work with comprehensive warranties. Structural work typically carries a 10-year warranty, while finishes and systems are covered for 1-5 years depending on the scope." },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <section className="relative pt-32 pb-24 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <SectionHeading subtitle="FAQs" title="Frequently Asked Questions" description="Find answers to common questions about our services, process, and what makes KIMI Construction different." light />
        </Container>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <Container>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-2xl border border-gray-100 dark:border-white/5 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-semibold text-primary dark:text-white pr-4">{faq.q}</span>
                  <ChevronDown size={20} className={cn("text-accent transition-transform duration-300 shrink-0", openIndex === index && "rotate-180")} />
                </button>
                <div className={cn("overflow-hidden transition-all duration-300", openIndex === index ? "max-h-96" : "max-h-0")}>
                  <p className="px-6 pb-6 text-gray-500 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}