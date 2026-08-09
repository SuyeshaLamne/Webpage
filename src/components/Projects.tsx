"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { projects, ProjectCategory, Project } from "@/lib/data";
import SectionHeader from "./SectionHeader";

const categories: ProjectCategory[] = [
  "AI",
  "Data Engineering",
  "Analytics",
  "Dashboards",
  "Machine Learning",
  "Automation",
  "Full Stack",
];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter]
  );

  return (
    <section id="projects" className="px-6 py-24 max-w-6xl mx-auto">
      <SectionHeader
        node="projects"
        title="Featured projects"
        description="AI agents, data pipelines, and BI applications — filter by discipline."
      />

      <div className="flex flex-wrap gap-2 mb-10">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className="text-xs font-mono rounded-full px-3 py-1.5 border transition-colors"
            style={{
              borderColor: filter === c ? "var(--accent)" : "var(--border)",
              color: filter === c ? "var(--accent)" : "var(--muted)",
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.button
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActive(p)}
              className="text-left card-surface rounded-2xl p-5 flex flex-col gap-3 hover:border-[var(--accent)] transition-colors group"
            >
              <div
                className="h-28 rounded-xl flex items-center justify-center font-mono text-xs"
                style={{
                  background:
                    "linear-gradient(135deg, color-mix(in srgb, var(--accent) 14%, transparent), color-mix(in srgb, var(--accent-2) 14%, transparent))",
                  color: "var(--muted)",
                }}
              >
                {p.categories[0]}
              </div>
              <h3 className="font-display font-semibold group-hover:text-[var(--accent)] transition-colors">
                {p.name}
              </h3>
              <p className="text-sm text-[var(--muted)] line-clamp-2">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                {p.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono rounded-md px-2 py-1 border border-[var(--border)] text-[var(--muted)]"
                  >
                    {t}
                  </span>
                ))}
                {p.tech.length > 3 && (
                  <span className="text-[10px] font-mono text-[var(--muted)] px-1 py-1">
                    +{p.tech.length - 3}
                  </span>
                )}
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            style={{ background: "rgba(4,7,10,0.7)" }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="card-surface rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto scrollbar-thin p-6 sm:p-8"
              style={{ background: "var(--surface)" }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="font-display text-2xl font-semibold">{active.name}</h3>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="shrink-0 h-8 w-8 rounded-lg border border-[var(--border)] flex items-center justify-center"
                >
                  <X size={14} />
                </button>
              </div>

              <p className="text-sm text-[var(--muted)] mb-5">{active.description}</p>

              <p className="node-label mb-2">the problem</p>
              <p className="text-sm text-[var(--muted)] mb-5">{active.problem}</p>

              <p className="node-label mb-2">approach</p>
              <ul className="space-y-1.5 mb-5">
                {active.approach.map((a) => (
                  <li key={a} className="text-sm text-[var(--muted)] flex gap-2">
                    <span style={{ color: "var(--accent)" }}>→</span> {a}
                  </li>
                ))}
              </ul>

              <p className="node-label mb-2">key achievements</p>
              <ul className="space-y-1.5 mb-5">
                {active.achievements.map((a) => (
                  <li key={a} className="text-sm text-[var(--muted)] flex gap-2">
                    <span style={{ color: "var(--accent)" }}>✓</span> {a}
                  </li>
                ))}
              </ul>

              <p className="node-label mb-2">tech stack</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {active.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono rounded-md px-2 py-1 border border-[var(--border)] text-[var(--muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                <span className="text-xs font-mono text-[var(--muted)]">{active.status}</span>
                {active.link && (
                  <a
                    href={active.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium"
                    style={{ color: "var(--accent)" }}
                  >
                    {active.link.label} <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
