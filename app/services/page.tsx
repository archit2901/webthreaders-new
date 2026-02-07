"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import GradientText from "@/components/ui/GradientText";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";
import PageTransition from "@/components/layout/PageTransition";

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="mesh-blob w-[500px] h-[500px] bg-[#4facfe] top-[-100px] left-[-200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-600 mb-4">
              Our Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-sora)] mb-6">
              Comprehensive <GradientText>Digital Solutions</GradientText>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              End-to-end services designed to transform your digital presence,
              streamline operations, and accelerate growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Sections */}
      {SERVICES.map((service, i) => {
        const Icon = service.icon;
        const isEven = i % 2 === 0;
        return (
          <section
            key={service.id}
            className={`py-20 ${isEven ? "bg-white" : "bg-slate-50"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  !isEven ? "md:direction-rtl" : ""
                }`}
              >
                <ScrollReveal
                  direction={isEven ? "left" : "right"}
                  className={!isEven ? "md:order-2" : ""}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: service.gradient }}
                  >
                    <Icon className="text-white" size={28} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-slate-700"
                      >
                        <CheckCircle
                          className="text-[#667eea] shrink-0"
                          size={18}
                        />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact">Request a Quote</Button>
                </ScrollReveal>

                <ScrollReveal
                  direction={isEven ? "right" : "left"}
                  delay={0.2}
                  className={!isEven ? "md:order-1" : ""}
                >
                  <div
                    className="aspect-[4/3] rounded-3xl flex items-center justify-center"
                    style={{ background: service.gradient }}
                  >
                    <Icon className="text-white/30" size={120} />
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        );
      })}

      <CTABanner />
    </PageTransition>
  );
}
