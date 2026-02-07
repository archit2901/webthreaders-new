"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import GradientText from "@/components/ui/GradientText";

const ThreadNetwork = dynamic(
  () => import("@/components/three/ThreadNetwork"),
  { ssr: false }
);

const clientLogos = [
  "TechNova",
  "Zenith",
  "Pulse",
  "Atlas Corp",
  "Metro",
  "BrightLearn",
  "Skyline",
  "Vertex",
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient fallback + Three.js */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-blue-50" />
      <Suspense fallback={null}>
        <ThreadNetwork />
      </Suspense>

      {/* Mesh gradient blobs */}
      <div className="mesh-blob w-[500px] h-[500px] bg-[#667eea] top-[-100px] right-[-100px]" />
      <div className="mesh-blob w-[400px] h-[400px] bg-[#f093fb] bottom-[-50px] left-[-100px]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-white/80 backdrop-blur-sm text-purple-600 border border-purple-100 mb-6">
            Your Premier Digital Agency
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-sora)] leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          We Build Digital{" "}
          <GradientText className="block sm:inline">Experiences</GradientText>{" "}
          That Move the World Forward
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          From stunning websites to powerful software, we thread innovation into
          every line of code. Transform your digital presence with a team that
          delivers extraordinary results.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Button href="/contact" size="lg">
            Start Your Project
          </Button>
          <Button href="/portfolio" variant="ghost" size="lg">
            Explore Our Work
          </Button>
        </motion.div>

        {/* Client logos */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <p className="text-xs uppercase tracking-widest text-slate-400 mb-6">
            Trusted by innovative companies
          </p>
          <div className="marquee">
            {[0, 1].map((set) => (
              <div key={set} className="marquee-content gap-12 px-6">
                {clientLogos.map((name) => (
                  <span
                    key={`${set}-${name}`}
                    className="text-slate-300 font-bold text-lg font-[family-name:var(--font-sora)] whitespace-nowrap"
                  >
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="animate-bounce-slow">
          <ChevronDown className="text-slate-400" size={28} />
        </div>
      </motion.div>
    </section>
  );
}
