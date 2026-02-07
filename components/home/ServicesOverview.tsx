"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

export default function ServicesOverview() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Mesh blobs */}
      <div className="mesh-blob w-[600px] h-[600px] bg-[#4facfe] top-[10%] right-[-200px]" />
      <div className="mesh-blob w-[400px] h-[400px] bg-[#f093fb] bottom-[10%] left-[-150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="What We Do"
          title="Services That Drive "
          gradientWord="Growth"
          description="Comprehensive digital solutions designed to elevate your business, from concept to launch and beyond."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="h-full flex flex-col">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: service.gradient }}
                  >
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                    {service.shortDescription}
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#667eea] hover:gap-3 transition-all duration-300"
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
