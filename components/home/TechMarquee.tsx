"use client";

import { TECH_STACK } from "@/lib/constants";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function TechMarquee() {
  return (
    <section className="py-16 bg-slate-50">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <p className="text-center text-xs uppercase tracking-widest text-slate-400">
            Technologies We Work With
          </p>
        </div>
        <div className="glass mx-4 sm:mx-8 py-4 overflow-hidden">
          <div className="marquee">
            {[0, 1].map((set) => (
              <div key={set} className="marquee-content gap-10 px-5">
                {TECH_STACK.map((tech) => (
                  <span
                    key={`${set}-${tech}`}
                    className="text-slate-400 font-semibold text-sm whitespace-nowrap hover:text-[#667eea] transition-colors duration-300 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
