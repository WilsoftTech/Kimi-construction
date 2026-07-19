"use client";

import Link from "next/link";
import { SITE_CONFIG, NAVIGATION } from "@/lib/constants";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const footerLinks = {
  Company: NAVIGATION,
  Services: [
    { label: "Commercial Construction", href: "/services/commercial" },
    { label: "Residential Construction", href: "/services/residential" },
    { label: "Road Construction", href: "/services/road" },
    { label: "Bridge Construction", href: "/services/bridge" },
    { label: "Steel Structures", href: "/services/steel" },
    { label: "Renovations", href: "/services/renovations" },
  ],
  Support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Get a Quote", href: "/quote" },
    { label: "FAQs", href: "/faq" },
    { label: "Careers", href: "/careers" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-dark-bg overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/3 rounded-full blur-[128px]" />

      <Container className="relative z-10">
        {/* Newsletter Section */}
        <div className="relative py-16 lg:py-20 border-b border-white/5">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Subscribe to our newsletter for the latest projects, industry insights, and company news.
            </p>
            <form className="flex gap-3 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/50 transition-colors"
              />
              <Button variant="accent" size="md" type="submit">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-6">
                <span className="text-2xl font-bold text-white">
                  {SITE_CONFIG.name.split(" ")[0]}
                  <span className="text-accent">.</span>
                </span>
              </Link>
              <p className="text-gray-400 mb-6 max-w-sm leading-relaxed">
                {SITE_CONFIG.description}
              </p>
              <div className="flex gap-3">
                {[
                  { label: "LinkedIn", href: SITE_CONFIG.social.linkedin },
                  { label: "Twitter", href: SITE_CONFIG.social.twitter },
                  { label: "Instagram", href: SITE_CONFIG.social.instagram },
                  { label: "Facebook", href: SITE_CONFIG.social.facebook },
                  { label: "YouTube", href: SITE_CONFIG.social.youtube },
                ].map(({ label, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-300"
                    aria-label={`Visit us on ${label}`}
                  >
                    <span className="text-xs font-bold">{label[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-white font-semibold mb-4">{title}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-accent transition-colors text-sm flex items-center gap-1 group"
                      >
                        {link.label}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="py-8 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Phone,
              label: "Phone",
              value: SITE_CONFIG.phone,
              href: `tel:${SITE_CONFIG.phone}`,
            },
            {
              icon: Mail,
              label: "Email",
              value: SITE_CONFIG.email,
              href: `mailto:${SITE_CONFIG.email}`,
            },
            {
              icon: MapPin,
              label: "Head Office",
              value: `${SITE_CONFIG.address.city}, ${SITE_CONFIG.address.state}`,
              href: "#",
            },
            {
              icon: Clock,
              label: "Working Hours",
              value: SITE_CONFIG.workingHours.weekdays,
              href: "#",
            },
          ].map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 text-gray-400 hover:text-accent transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent/30 group-hover:bg-accent/5 transition-all">
                <Icon size={18} className="group-hover:text-accent transition-colors" />
              </div>
              <div>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-sm text-white">{value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-sm text-gray-500 hover:text-accent transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-gray-500 hover:text-accent transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}