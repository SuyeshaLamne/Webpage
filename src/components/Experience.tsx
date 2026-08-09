"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="px-6 py-24 max-w-4xl mx-auto">
      <SectionHeader
        node="experience"
        title="Where I've worked"
        description="Each role, expanded — responsibilities, tools, and how it fits the pipeline."
      />

      <div className="relative pl-8">
        <div
          className="absolute left-[7px] top-2 bottom-2 w-[2px]"
          style={{ background: "var(--border)" }}
        />
        {experience.map((role, i) => {
          const open = openIndex === i;
          return (
            <motion.div
              key={role.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-6"
            >
              <span
                className="absolute -left-8 top-6 h-3.5 w-3.5 rounded-full border-2"
                style={{
                  borderColor: role.current ? "var(--accent)" : "var(--border)",
                  background: "var(--bg)",
                }}
              />
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className="w-full text-left card-surface rounded-2xl p-5 sm:p-6 hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-display text-lg font-semibold">{role.role}</h3>
                      {role.current && (
                        <span
                          className="node-label rounded-full px-2 py-0.5 border"
                          style={{ borderColor: "var(--accent)" }}
                        >
                          current
                        </span>
                      )}
                    </div>
                    <p className="text-sm mt-1" style={{ color: "var(--accent)" }}>
                      {role.company}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-[var(--muted)] font-mono">
                      <span>{role.duration}</span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {role.location}
                      </span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-1 shrink-0"
                  >
                    <ChevronDown size={18} className="text-[var(--muted)]" />
                  </motion.div>
                </div>

                <p className="text-sm text-[var(--muted)] mt-3">{role.summary}</p>

                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 mt-4 border-t border-[var(--border)]">
                        <p className="node-label mb-2">responsibilities</p>
                        <ul className="space-y-1.5 mb-4">
                          {role.responsibilities.map((r) => (
                            <li
                              key={r}
                              className="text-sm text-[var(--muted)] flex gap-2"
                            >
                              <span style={{ color: "var(--accent)" }}>→</span> {r}
                            </li>
                          ))}
                        </ul>
                        <p className="node-label mb-2">tech</p>
                        <div className="flex flex-wrap gap-2">
                          {role.tech.map((t) => (
                            <span
                              key={t}
                              className="text-xs font-mono rounded-md px-2 py-1 border border-[var(--border)] text-[var(--muted)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
