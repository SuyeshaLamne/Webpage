"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-24 max-w-6xl mx-auto">
      <SectionHeader
        node="testimonials"
        title="What people say"
        description="Recommendations from people I've worked with."
      />

      <div className="grid sm:grid-cols-2 gap-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card-surface rounded-2xl p-5"
          >
            <Quote size={18} style={{ color: "var(--accent)" }} className="mb-3" />
            <p className="text-sm text-[var(--muted)] italic">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-4 text-sm">
              {t.link ? (
                <a
                  href={t.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-[var(--accent)] transition-colors"
                >
                  {t.name}
                </a>
              ) : (
                <p className="font-medium">{t.name}</p>
              )}
              <p className="text-[var(--muted)] text-xs">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
