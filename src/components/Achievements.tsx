"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievements } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 py-24 max-w-6xl mx-auto">
      <SectionHeader node="achievements" title="Achievements & recognition" />

      <div className="grid sm:grid-cols-2 gap-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card-surface rounded-2xl p-5 flex gap-4"
          >
            <div
              className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "color-mix(in srgb, var(--accent-2) 16%, transparent)" }}
            >
              <Award size={18} style={{ color: "var(--accent-2)" }} />
            </div>
            <div>
              <h3 className="font-display font-semibold">{a.title}</h3>
              <p className="text-sm text-[var(--muted)] mt-1">{a.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
