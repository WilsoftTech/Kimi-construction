import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  { id: 1, title: "The Future of Sustainable Construction: Trends to Watch in 2025", excerpt: "Explore the latest innovations in green building materials, energy-efficient designs, and sustainable construction practices shaping the industry.", category: "Sustainability", date: "Mar 15, 2025", image: "https://images.unsplash.com/photo-1541888946425-d81bbd40a9e2?w=800&q=80" },
  { id: 2, title: "How BIM Technology is Revolutionizing Project Management", excerpt: "Building Information Modeling is transforming how construction projects are planned, executed, and managed from start to finish.", category: "Technology", date: "Mar 10, 2025", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80" },
  { id: 3, title: "Top 10 Architectural Trends Defining Modern Skylines", excerpt: "From parametric design to biophilic architecture, discover the trends shaping the buildings of tomorrow.", category: "Architecture", date: "Mar 5, 2025", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" },
  { id: 4, title: "Safety First: Innovations in Construction Site Safety", excerpt: "New technologies and protocols are making construction sites safer than ever before. Learn about the latest advancements.", category: "Construction", date: "Feb 28, 2025", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80" },
  { id: 5, title: "The Role of AI in Modern Construction Management", excerpt: "Artificial intelligence is streamlining everything from scheduling to quality control in construction projects worldwide.", category: "Technology", date: "Feb 20, 2025", image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80" },
  { id: 6, title: "Building for Resilience: Climate-Adaptive Infrastructure", excerpt: "How the construction industry is adapting to climate change with resilient infrastructure and adaptive design strategies.", category: "Engineering", date: "Feb 15, 2025", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80" },
];

export default function BlogPage() {
  return (
    <>
      <section className="relative pt-32 pb-24 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <SectionHeading subtitle="Our Blog" title="Industry Insights" description="Stay informed with the latest news, trends, and insights from the construction and engineering world." light />
        </Container>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} className="group">
                <article className="rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5 bg-white dark:bg-white/[0.02] hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider">{post.category}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar size={12} />{post.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-primary dark:text-white mb-2 group-hover:text-accent transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent group/link">
                      Read More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}