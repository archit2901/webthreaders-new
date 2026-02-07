"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function CTABanner() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-[#667eea] via-[#764ba2] to-[#f093fb] p-12 md:p-16 text-center relative overflow-hidden noise-overlay">
          {/* Floating shapes */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-8 left-8 w-16 h-16 border-2 border-white/20 rounded-lg"
          />
          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-8 right-8 w-20 h-20 border-2 border-white/20 rounded-full"
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-16 w-8 h-8 bg-white/10 rounded-full"
          />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-sora)] text-white mb-4">
              Ready to Build Something Extraordinary?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Let&apos;s discuss your project and bring your vision to life. Your
              next big digital success story starts here.
            </p>
            <Button href="/contact" variant="white" size="lg">
              Get in Touch
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
