"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { BLOG_POSTS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import GradientText from "@/components/ui/GradientText";
import GlassCard from "@/components/ui/GlassCard";
import ScrollReveal from "@/components/shared/ScrollReveal";
import PageTransition from "@/components/layout/PageTransition";

export default function BlogPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="mesh-blob w-[500px] h-[500px] bg-[#a18cd1] top-[-100px] left-[-200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-600 mb-4">
              Blog
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-sora)] mb-6">
              Insights & <GradientText>Ideas</GradientText>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Thoughts on technology, design, and building great digital
              products from the Web Threaders team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 0.1}>
                <GlassCard className="h-full flex flex-col">
                  {/* Featured image placeholder */}
                  <div
                    className="aspect-[16/9] rounded-xl mb-4 -mx-2 -mt-2 overflow-hidden"
                    style={{ background: post.gradient }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-white/20 text-6xl font-bold font-[family-name:var(--font-sora)]">
                        {post.title[0]}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Calendar size={12} />
                      {formatDate(post.date)}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-2 flex-1">
                    {post.title}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#667eea] hover:gap-3 transition-all duration-300"
                  >
                    Read More <ArrowRight size={14} />
                  </Link>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
