"use client";

import { motion } from "framer-motion";
import GradientText from "./GradientText";

interface SectionHeadingProps {
  label?: string;
  title: string;
  gradientWord?: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeading({
  label,
  title,
  gradientWord,
  description,
  centered = true,
}: SectionHeadingProps) {
  const titleParts = gradientWord ? title.split(gradientWord) : [title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={centered ? "text-center" : ""}
    >
      {label && (
        <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-purple-50 text-purple-600 mb-4">
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-sora)] text-slate-900 mb-4">
        {gradientWord ? (
          <>
            {titleParts[0]}
            <GradientText>{gradientWord}</GradientText>
            {titleParts[1] || ""}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  );
}
