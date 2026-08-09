"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" className="px-6 py-24 max-w-4xl mx-auto">
      <SectionHeader node="education" title="Education" />

      <div className="grid gap-5">
        {education.map((e, i) => (
          <motion.div
            key={e.degree}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-5"
          >
            <div
              className="h-12 w-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "color-mix(in srgb, var(--accent) 14%, transparent)" }}
            >
              <GraduationCap size={20} style={{ color: "var(--accent)" }} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg">{e.degree}</h3>
              <p className="text-sm mt-0.5" style={{ color: "var(--accent)" }}>
                {e.school}
              </p>
              <div className="flex items-center gap-3 mt-2 text-xs font-mono text-[var(--muted)]">
                <span>{e.duration}</span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {e.location}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 border"
                  style={{ borderColor: "var(--border)" }}
                >
                  {e.status}
                </span>
              </div>
              <p className="text-sm text-[var(--muted)] mt-3">{e.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
