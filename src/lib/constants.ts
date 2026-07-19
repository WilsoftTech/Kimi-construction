export const SITE_CONFIG = {
  name: "KIMI Construction",
  tagline: "Building Tomorrow's Landmarks Today",
  description:
    "A premier construction company delivering architectural excellence across commercial, residential, and infrastructure projects worldwide.",
  url: "https://kimi-construction.com",
  email: "info@kimi-construction.com",
  phone: "+1 (555) 123-4567",
  whatsapp: "+15551234567",
  address: {
    street: "200 Park Avenue",
    city: "New York",
    state: "NY",
    zip: "10166",
    country: "United States",
  },
  offices: [
    {
      city: "New York",
      address: "200 Park Avenue, New York, NY 10166",
      phone: "+1 (555) 123-4567",
      email: "nyc@kimi-construction.com",
      coordinates: { lat: 40.758, lng: -73.985 },
    },
    {
      city: "London",
      address: "1 Canada Square, London E14 5AB",
      phone: "+44 (20) 7946-0958",
      email: "london@kimi-construction.com",
      coordinates: { lat: 51.505, lng: -0.019 },
    },
    {
      city: "Dubai",
      address: "Burj Khalifa, Dubai, UAE",
      phone: "+971 (4) 888-8888",
      email: "dubai@kimi-construction.com",
      coordinates: { lat: 25.197, lng: 55.274 },
    },
  ],
  workingHours: {
    weekdays: "8:00 AM - 6:00 PM",
    saturday: "9:00 AM - 2:00 PM",
    sunday: "Closed",
  },
  social: {
    linkedin: "https://linkedin.com/company/kimi-construction",
    twitter: "https://twitter.com/kimi_construction",
    instagram: "https://instagram.com/kimi_construction",
    facebook: "https://facebook.com/kimi-construction",
    youtube: "https://youtube.com/@kimi-construction",
  },
} as const;

export const NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Projects Completed", icon: "Building2" },
  { value: 25, suffix: "+", label: "Years Experience", icon: "Calendar" },
  { value: 200, suffix: "+", label: "Expert Engineers", icon: "Users" },
  { value: 50, suffix: "+", label: "Awards Won", icon: "Trophy" },
] as const;

export const PROJECT_CATEGORIES = [
  "All",
  "Commercial",
  "Residential",
  "Infrastructure",
  "Industrial",
  "Renovation",
] as const;

export const SERVICE_CATEGORIES = [
  "Commercial Construction",
  "Residential Construction",
  "Road Construction",
  "Bridge Construction",
  "Steel Structures",
  "Renovations",
  "Interior Fit-Out",
  "Architecture",
  "Engineering",
  "Project Management",
] as const;

export const BLOG_CATEGORIES = [
  "Construction",
  "Architecture",
  "Engineering",
  "Design",
  "Sustainability",
  "Technology",
  "Industry News",
] as const;

export const CAREER_DEPARTMENTS = [
  "Engineering",
  "Architecture",
  "Project Management",
  "Construction",
  "Design",
  "Administration",
  "Safety",
] as const;