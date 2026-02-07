"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import GradientText from "@/components/ui/GradientText";
import PageTransition from "@/components/layout/PageTransition";
import CTABanner from "@/components/home/CTABanner";

const categories = ["All", "Websites", "Apps", "Software", "Branding"];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="mesh-blob w-[500px] h-[500px] bg-[#f093fb] top-[-100px] right-[-200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-600 mb-4">
              Our Work
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-sora)] mb-6">
              Projects That <GradientText>Speak</GradientText> for Themselves
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From startups to enterprises, we&apos;ve delivered impactful
              digital solutions across industries. Explore our portfolio.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  activeCategory === cat
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-900 bg-slate-100"
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="filter-pill"
                    className="absolute inset-0 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>

          {/* Project grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer"
                >
                  <div
                    className="aspect-[4/3] w-full"
                    style={{ background: project.gradient }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-white/20 text-8xl font-bold font-[family-name:var(--font-sora)]">
                        {project.title[0]}
                      </span>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <div className="flex gap-2 mb-2">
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
                      View Project <ArrowUpRight size={14} />
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-0 transition-opacity">
                    <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 font-[family-name:var(--font-sora)]">
                      {project.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </PageTransition>
  );
}
