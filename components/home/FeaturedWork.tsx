"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FeaturedWork() {
  const featured = PROJECTS.slice(0, 4);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our Work"
          title="Crafted with "
          gradientWord="Precision"
          description="Every project is an opportunity to create something extraordinary. Here are some of our recent favorites."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Gradient placeholder image */}
              <div
                className="aspect-[16/10] w-full"
                style={{ background: project.gradient }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-white/30 text-6xl font-bold font-[family-name:var(--font-sora)]">
                    {project.title[0]}
                  </span>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <div className="flex items-center gap-2 mb-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white font-[family-name:var(--font-sora)] mb-1">
                  {project.title}
                </h3>
                <p className="text-white/80 text-sm mb-3 line-clamp-2">
                  {project.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-white">
                  View Case Study <ArrowUpRight size={14} />
                </span>
              </div>

              {/* Always-visible info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-1 font-[family-name:var(--font-sora)]">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
