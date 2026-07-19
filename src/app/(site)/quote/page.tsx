"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Check, ChevronRight, ChevronLeft, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Project Type", "Details", "Budget & Timeline", "Location", "Review"];

const projectTypes = [
  { value: "commercial", label: "Commercial Construction" },
  { value: "residential", label: "Residential Construction" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "industrial", label: "Industrial" },
  { value: "renovation", label: "Renovation" },
  { value: "other", label: "Other" },
];

export default function QuotePage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    projectType: "",
    description: "",
    squareFootage: "",
    budget: "",
    timeline: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    name: "",
    email: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field: string, value: string) => setFormData((prev) => ({ ...prev, [field]: value }));

  const handleNext = () => setStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 0));

  const handleSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-dark-bg">
        <Container className="text-center">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-accent" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Quote Request Submitted!</h1>
          <p className="text-gray-400 max-w-md mx-auto">Thank you for your interest. Our team will review your project details and get back to you within 24 hours with a personalized quote.</p>
        </Container>
      </section>
    );
  }

  return (
    <>
      <section className="relative pt-32 pb-16 bg-dark-bg overflow-hidden">
        <Container className="relative z-10">
          <SectionHeading subtitle="Get a Quote" title="Request a Free Quote" description="Tell us about your project and we'll provide a detailed, no-obligation quote within 24 hours." light />
        </Container>
      </section>

      <section className="py-16 bg-white dark:bg-dark-bg">
        <Container>
          <div className="max-w-3xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all", i <= step ? "bg-accent text-white" : "bg-gray-100 dark:bg-white/5 text-gray-400")}>
                    {i + 1}
                  </div>
                  {i < steps.length - 1 && <div className={cn("w-12 sm:w-20 h-1 mx-2 rounded", i < step ? "bg-accent" : "bg-gray-100 dark:bg-white/5")} />}
                </div>
              ))}
            </div>

            {/* Form Steps */}
            <div className="bg-white dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 rounded-3xl p-8 lg:p-12">
              {step === 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">What type of project are you planning?</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projectTypes.map((type) => (
                      <button key={type.value} onClick={() => update("projectType", type.value)} className={cn("p-4 rounded-xl border-2 text-left transition-all", formData.projectType === type.value ? "border-accent bg-accent/5" : "border-gray-200 dark:border-white/10 hover:border-accent/30")}>
                        <span className="font-medium text-primary dark:text-white">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Project Details</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Project Description</label>
                      <textarea rows={4} value={formData.description} onChange={(e) => update("description", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" placeholder="Describe your project in detail..." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Square Footage (approx.)</label>
                      <input value={formData.squareFootage} onChange={(e) => update("squareFootage", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" placeholder="e.g., 5,000 sq ft" />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Budget & Timeline</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Estimated Budget</label>
                      <select value={formData.budget} onChange={(e) => update("budget", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50">
                        <option value="">Select budget range</option>
                        <option value="under-500k">Under $500,000</option>
                        <option value="500k-1m">$500,000 - $1,000,000</option>
                        <option value="1m-5m">$1,000,000 - $5,000,000</option>
                        <option value="5m-10m">$5,000,000 - $10,000,000</option>
                        <option value="10m+">$10,000,000+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Desired Timeline</label>
                      <select value={formData.timeline} onChange={(e) => update("timeline", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50">
                        <option value="">Select timeline</option>
                        <option value="asap">As soon as possible</option>
                        <option value="3-6">3 - 6 months</option>
                        <option value="6-12">6 - 12 months</option>
                        <option value="12-18">12 - 18 months</option>
                        <option value="18+">18+ months</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Project Location</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Street Address</label>
                      <input value={formData.street} onChange={(e) => update("street", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">City</label>
                        <input value={formData.city} onChange={(e) => update("city", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">State</label>
                        <input value={formData.state} onChange={(e) => update("state", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">ZIP</label>
                        <input value={formData.zip} onChange={(e) => update("zip", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 className="text-2xl font-bold text-primary dark:text-white mb-6">Review & Submit</h2>
                  <div className="space-y-4 mb-8">
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/[0.02]">
                      <p className="text-sm text-gray-500">Project Type</p>
                      <p className="font-medium text-primary dark:text-white capitalize">{formData.projectType}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/[0.02]">
                      <p className="text-sm text-gray-500">Description</p>
                      <p className="font-medium text-primary dark:text-white">{formData.description || "Not provided"}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/[0.02]">
                      <p className="text-sm text-gray-500">Budget & Timeline</p>
                      <p className="font-medium text-primary dark:text-white">{formData.budget} / {formData.timeline}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/[0.02]">
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium text-primary dark:text-white">{formData.street}, {formData.city}, {formData.state} {formData.zip}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Name</label>
                      <input value={formData.name} onChange={(e) => update("name", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                        <input type="email" value={formData.email} onChange={(e) => update("email", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => update("phone", e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100 dark:border-white/5">
                <Button variant="ghost" onClick={handlePrev} disabled={step === 0} className="flex items-center gap-2">
                  <ChevronLeft size={18} /> Previous
                </Button>
                {step < steps.length - 1 ? (
                  <Button variant="accent" onClick={handleNext} disabled={step === 0 && !formData.projectType} className="flex items-center gap-2">
                    Next <ChevronRight size={18} />
                  </Button>
                ) : (
                  <Button variant="accent" onClick={handleSubmit} className="flex items-center gap-2">
                    <Send size={18} /> Submit Request
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}