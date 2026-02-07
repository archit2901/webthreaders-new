"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent(
      (c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  const next = () =>
    setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="mesh-blob w-[500px] h-[500px] bg-[#a18cd1] top-[20%] left-[-200px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="Testimonials"
          title="What Our Clients "
          gradientWord="Say"
        />

        <div className="mt-16 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass p-8 md:p-12 text-center"
            >
              <Quote className="mx-auto mb-6 text-[#667eea] opacity-30" size={48} />
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8 italic">
                &ldquo;{TESTIMONIALS[current].quote}&rdquo;
              </p>
              <div>
                <div className="w-12 h-12 rounded-full mx-auto mb-3 bg-gradient-to-r from-[#667eea] to-[#764ba2] flex items-center justify-center text-white font-bold text-lg">
                  {TESTIMONIALS[current].name[0]}
                </div>
                <p className="font-semibold text-slate-900">
                  {TESTIMONIALS[current].name}
                </p>
                <p className="text-sm text-slate-500">
                  {TESTIMONIALS[current].role},{" "}
                  {TESTIMONIALS[current].company}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#667eea] hover:border-[#667eea] transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 bg-gradient-to-r from-[#667eea] to-[#764ba2]"
                      : "bg-slate-300"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-[#667eea] hover:border-[#667eea] transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
