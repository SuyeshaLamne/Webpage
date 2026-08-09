"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  node,
  title,
  description,
}: {
  node: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mb-12"
    >
      <div className="node-label mb-3">node: {node}</div>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[var(--muted)] text-base sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}
