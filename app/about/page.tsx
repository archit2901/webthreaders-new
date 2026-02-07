"use client";

import { motion } from "framer-motion";
import { Lightbulb, Shield, Award, Heart } from "lucide-react";
import { TEAM } from "@/lib/constants";
import GradientText from "@/components/ui/GradientText";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import CTABanner from "@/components/home/CTABanner";
import PageTransition from "@/components/layout/PageTransition";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We push boundaries and embrace emerging technologies to deliver solutions that set new standards.",
    gradient: "var(--gradient-primary)",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Transparency and honesty guide every interaction. We build trust through open communication and reliable delivery.",
    gradient: "var(--gradient-cool)",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Good enough isn't in our vocabulary. We pursue perfection in every pixel, every line of code, every strategy.",
    gradient: "var(--gradient-accent)",
  },
  {
    icon: Heart,
    title: "Client-First",
    description: "Your success is our success. We listen deeply, understand your goals, and craft solutions that exceed expectations.",
    gradient: "var(--gradient-warm)",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="mesh-blob w-[500px] h-[500px] bg-[#667eea] top-[-100px] right-[-200px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-600 mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-sora)] mb-6">
              About <GradientText>Web Threaders</GradientText>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A passionate team of technologists, designers, and strategists weaving digital
              excellence for businesses across the globe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-600 mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-6">
                From a Bold Vision to a <GradientText>Global Mission</GradientText>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Web Threaders was born from a simple belief: every business deserves
                  extraordinary digital experiences, regardless of size or industry.
                  We started as a small team of developers with big ambitions and a
                  relentless drive to create.
                </p>
                <p>
                  Over eight years, we&apos;ve grown into a full-service digital agency
                  serving clients across the globe. Our name reflects our approach —
                  we thread together technology, design, and strategy into seamless
                  digital tapestries that drive real business results.
                </p>
                <p>
                  Today, with 50+ specialists across engineering, design, and
                  marketing, we continue to push the boundaries of what&apos;s possible in
                  the digital space. Our reach is truly global.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#f093fb] p-1">
                  <div className="w-full h-full rounded-3xl bg-white flex items-center justify-center">
                    <div className="text-center p-8">
                      <span className="text-7xl font-bold gradient-text font-[family-name:var(--font-sora)]">
                        8+
                      </span>
                      <p className="text-slate-600 text-lg mt-2">
                        Years of building the future
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-gradient-to-r from-[#4facfe] to-[#00f2fe] flex items-center justify-center">
                  <span className="text-white font-bold text-2xl font-[family-name:var(--font-sora)]">
                    150+
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <GlassCard className="h-full">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#667eea] to-[#764ba2] flex items-center justify-center mb-4">
                  <Lightbulb className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-3">
                  Our Mission
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  To empower businesses with innovative digital solutions that
                  transform ideas into impactful realities. We thread technology and
                  creativity together to build products that matter, creating lasting
                  value for our clients and their customers.
                </p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <GlassCard className="h-full">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#4facfe] to-[#00f2fe] flex items-center justify-center mb-4">
                  <Award className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-3">
                  Our Vision
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  To be recognized as the world&apos;s most trusted digital partner — a
                  team that businesses turn to when they need technology done right.
                  We envision a future where every business, regardless of size, has
                  access to world-class digital experiences.
                </p>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Values"
            title="What Drives "
            gradientWord="Us"
            description="The principles that guide every decision, every project, every line of code."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} delay={i * 0.1}>
                  <GlassCard className="text-center h-full">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                      style={{ background: value.gradient }}
                    >
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-lg font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </GlassCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Team"
            title="Meet the "
            gradientWord="Minds"
            description="Talented individuals who bring diverse expertise and shared passion to every project."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.1}>
                <GlassCard className="text-center group">
                  <div
                    className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold font-[family-name:var(--font-sora)]"
                    style={{ background: member.gradient }}
                  >
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-sora)] text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-sm text-slate-500">{member.role}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </PageTransition>
  );
}
