"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative pt-32 pb-24 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <SectionHeading
            subtitle="Contact Us"
            title="Get in Touch"
            description="Have a project in mind? We'd love to hear from you. Reach out and let's discuss how we can bring your vision to life."
            light
          />
        </Container>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-8">Our Offices</h2>
              <div className="space-y-8">
                {SITE_CONFIG.offices.map((office) => (
                  <div key={office.city} className="p-6 rounded-2xl border border-gray-100 dark:border-white/5 hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-bold text-primary dark:text-white mb-3">{office.city}</h3>
                    <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                      <p className="flex items-center gap-2"><MapPin size={14} className="text-accent" />{office.address}</p>
                      <p className="flex items-center gap-2"><Phone size={14} className="text-accent" />{office.phone}</p>
                      <p className="flex items-center gap-2"><Mail size={14} className="text-accent" />{office.email}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
                <h3 className="text-lg font-bold text-primary dark:text-white mb-3">Working Hours</h3>
                <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                  <p className="flex items-center gap-2"><Clock size={14} className="text-accent" />Weekdays: {SITE_CONFIG.workingHours.weekdays}</p>
                  <p className="flex items-center gap-2"><Clock size={14} className="text-accent" />Saturday: {SITE_CONFIG.workingHours.saturday}</p>
                  <p className="flex items-center gap-2"><Clock size={14} className="text-accent" />Sunday: {SITE_CONFIG.workingHours.sunday}</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-primary dark:text-white mb-8">Send a Message</h2>
              {submitted ? (
                <div className="p-8 rounded-2xl bg-accent/5 border border-accent/10 text-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-primary dark:text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-500">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">First Name</label>
                      <input required className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Last Name</label>
                      <input required className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50 transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                    <input type="email" required className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                    <input type="tel" className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                    <input required className="w-full h-12 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                    <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-primary dark:text-white focus:outline-none focus:border-accent/50 transition-colors resize-none" />
                  </div>
                  <Button type="submit" variant="accent" size="lg" loading={loading} className="w-full">
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}