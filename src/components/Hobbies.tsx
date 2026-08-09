"use client";

import { motion } from "framer-motion";
import { hobbies } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Hobbies() {
  return (
    <section id="hobbies" className="px-6 py-24 max-w-6xl mx-auto">
      <SectionHeader
        node="off-hours"
        title="Outside of work"
        description="What I do when I'm not in a notebook or a dashboard."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hobbies.map((h, i) => (
          <motion.div
            key={h.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="card-surface rounded-2xl p-5"
          >
            <h3 className="font-display font-semibold">{h.name}</h3>
            <p className="text-sm text-[var(--muted)] mt-1.5">{h.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
