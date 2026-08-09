"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24 max-w-6xl mx-auto">
      <SectionHeader
        node="skills"
        title="Technical skills"
        description="Grouped by where they sit in the pipeline — from raw ingestion to AI agents to the dashboard."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: gi * 0.06 }}
            className="card-surface rounded-2xl p-5"
          >
            <h3 className="font-display font-semibold mb-4">{group.name}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: gi * 0.06 + si * 0.03 }}
                  className="text-xs font-mono rounded-md px-2.5 py-1.5 border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)] transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
