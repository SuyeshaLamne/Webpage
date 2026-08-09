"use client";

import { motion } from "framer-motion";
import { Download, FileText, Eye } from "lucide-react";
import SectionHeader from "./SectionHeader";

export default function Resume() {
  return (
    <section id="resume" className="px-6 py-24 max-w-4xl mx-auto">
      <SectionHeader
        node="resume"
        title="Resume"
        description="Grab the full resume, or preview it inline."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="card-surface rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6"
      >
        <div
          className="h-16 w-16 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "color-mix(in srgb, var(--accent) 14%, transparent)" }}
        >
          <FileText size={26} style={{ color: "var(--accent)" }} />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="font-display font-semibold text-lg">Suyesha Lamne — Resume</h3>
          <p className="text-sm text-[var(--muted)] mt-1">
            Add <code className="font-mono text-xs">/public/resume.pdf</code> to enable the
            download and preview links below.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
          >
            <Eye size={14} /> Preview
          </a>
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume.pdf`}
            download
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
            style={{ background: "var(--accent)", color: "#06110d" }}
          >
            <Download size={14} /> Download
          </a>
        </div>
      </motion.div>
    </section>
  );
}
