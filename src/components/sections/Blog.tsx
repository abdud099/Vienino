"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const blogPosts = [
  {
    title: "Emerging Trends in Agency Services",
    desc: "AI-augmented creativity, ethical data, hybrid pricing, modular pods, and fractional talent are reshaping the agency landscape.",
    image: "/images/card/Workspace.png",
  },
  {
    title: "Enhancing Client Relationships in Agencies",
    desc: "Strengthen long-term revenue and retention by systematically upgrading client relationship management and collaboration practices.",
    image: "/images/card/Two-Workspace.png",
  },
  {
    title: "The Role of Branding in Agency Success",
    desc: "Elevate sustainable growth, pricing power, and talent attraction by treating your agency’s brand as a strategic business asset.",
    image: "/images/card/Lummi.png",
  },
];

export default function Blog() {
  return (
    <section className="py-24 bg-white" id="blog">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        {/* Header */}
        <span className="inline-block bg-gray-100 text-gray-800 text-sm px-4 py-1 rounded-full mb-5">
          Blog
        </span>

        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-tight mb-6">
          Strategic Insights for <br className="hidden md:block" />
          High-Performing Agencies
        </h2>

        <p className="text-gray-500 text-lg max-w-3xl mx-auto mb-16 leading-relaxed">
          Actionable analysis on positioning, branding, AI leverage, and client
          value — turn your agency into a compounding, defensible growth engine.
        </p>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
          {blogPosts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 text-left"
            >
              <div className="relative w-full h-64 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#1b4e50] transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">{post.desc}</p>

                <a
                  href="#"
                  className="text-[#1b4e50] font-semibold mt-4 flex items-center gap-1 "
                >
                  Read more <ChevronRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
