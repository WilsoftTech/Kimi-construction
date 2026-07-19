import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { ArrowLeft, Calendar, User } from "lucide-react";

const posts = [
  { id: 1, title: "The Future of Sustainable Construction: Trends to Watch in 2025", content: "The construction industry is undergoing a green revolution. From carbon-negative concrete to solar-integrated facades, sustainable building practices are no longer optional—they're essential. In this comprehensive analysis, we explore the key trends shaping sustainable construction in 2025 and beyond.\n\nOne of the most exciting developments is the rise of mass timber construction. Engineered wood products like cross-laminated timber (CLT) are now being used in high-rise buildings, offering a renewable alternative to steel and concrete. Projects like the Ascent tower in Milwaukee demonstrate that timber buildings can reach 25 stories or more.\n\nAnother game-changing trend is the integration of AI and IoT in building management systems. Smart buildings can now optimize energy usage in real-time, reducing operational costs by up to 30%. Sensors monitor everything from occupancy patterns to air quality, creating healthier, more efficient spaces.", category: "Sustainability", date: "Mar 15, 2025", author: "John Kimani", image: "https://images.unsplash.com/photo-1541888946425-d81bbd40a9e2?w=1200&q=80" },
  { id: 2, title: "How BIM Technology is Revolutionizing Project Management", content: "Building Information Modeling (BIM) has transformed from a niche tool into an industry standard. This digital representation of physical and functional characteristics of a facility creates a shared knowledge resource for information about a facility, forming a reliable basis for decisions during its life-cycle.\n\nBIM enables project teams to collaborate more effectively, reducing errors and rework. With 3D modeling, clash detection, and 4D scheduling, project managers can identify potential issues before they occur on site. The result is faster project delivery, reduced costs, and higher quality outcomes.\n\nAs BIM technology continues to evolve, we're seeing integration with augmented reality (AR) for on-site visualization, laser scanning for as-built verification, and cloud-based platforms for real-time collaboration across global teams.", category: "Technology", date: "Mar 10, 2025", author: "Sarah Williams", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80" },
  { id: 3, title: "Top 10 Architectural Trends Defining Modern Skylines", content: "Architecture is constantly evolving, reflecting changes in technology, culture, and environmental awareness. Today's skylines are being shaped by trends that prioritize sustainability, wellness, and community connection.\n\nBiophilic design continues to gain momentum, with buildings incorporating living walls, rooftop gardens, and natural materials. Parametric architecture allows for complex, organic forms that were previously impossible to construct. Adaptive reuse projects breathe new life into historic structures, preserving cultural heritage while meeting modern needs.\n\nThe trend toward mixed-use developments creates vibrant communities where people can live, work, and play without relying on cars. These developments feature integrated public spaces, retail, and amenities that foster social interaction and reduce urban sprawl.", category: "Architecture", date: "Mar 5, 2025", author: "Michael Chen", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80" },
];

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = posts.find((p) => p.id === Number(params.id));
  if (!post) notFound();

  return (
    <>
      <section className="relative pt-32 pb-16 bg-dark-bg overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="w-full h-full" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`, backgroundSize: "40px 40px" }} />
        </div>
        <Container className="relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-gray-400 hover:text-accent transition-colors mb-8">
            <ArrowLeft size={18} /> Back to Blog
          </Link>
          <div className="max-w-3xl">
            <span className="text-accent font-semibold tracking-wider uppercase text-sm">{post.category}</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-gray-400 mb-8">
              <span className="flex items-center gap-1"><User size={16} />{post.author}</span>
              <span className="flex items-center gap-1"><Calendar size={16} />{post.date}</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white dark:bg-dark-bg">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="relative h-80 rounded-2xl overflow-hidden mb-12">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {post.content.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}