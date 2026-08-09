"use client";

import { motion } from "framer-motion";
import { Sparkles, Target, Compass } from "lucide-react";
import { about } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="px-6 py-24 max-w-5xl mx-auto">
      <SectionHeader
        node="about"
        title="A bit about how I got here"
        description="From reports to pipelines to AI agents — the story, the motivation, and what I'm working toward next."
      />

      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-5">
          {about.story.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-[var(--muted)] leading-relaxed"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-surface rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} style={{ color: "var(--accent)" }} />
              <span className="text-sm font-medium">What drives me</span>
            </div>
            <ul className="space-y-2">
              {about.motivations.map((m) => (
                <li key={m} className="text-sm text-[var(--muted)] flex gap-2">
                  <span style={{ color: "var(--accent)" }}>—</span> {m}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card-surface rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <Target size={16} style={{ color: "var(--accent-2)" }} />
              <span className="text-sm font-medium">Where I&apos;m headed</span>
            </div>
            <p className="text-sm text-[var(--muted)]">{about.goals}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card-surface rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <Compass size={16} style={{ color: "var(--accent)" }} />
              <span className="text-sm font-medium">How I work</span>
            </div>
            <p className="text-sm text-[var(--muted)]">{about.philosophy}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
