"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "ingest", label: "ingest" },
  { id: "transform", label: "transform" },
  { id: "model", label: "model / agent" },
  { id: "serve", label: "serve" },
];

export default function PipelineSignature() {
  return (
    <div className="w-full max-w-2xl">
      <div className="relative flex items-center justify-between gap-6">
        <svg
          className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px]"
          preserveAspectRatio="none"
        >
          <motion.line
            x1="0"
            y1="1"
            x2="100%"
            y2="1"
            stroke="var(--border)"
            strokeWidth="2"
          />
          <motion.line
            x1="0"
            y1="1"
            x2="100%"
            y2="1"
            stroke="var(--accent)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: "easeInOut", delay: 0.3 }}
          />
        </svg>
        {nodes.map((node, i) => (
          <motion.div
            key={node.id}
            className="relative z-10 flex flex-col items-center gap-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.25 }}
          >
            <motion.span
              className="block h-3 w-3 rounded-full border-2"
              style={{ borderColor: "var(--accent)", background: "var(--bg)" }}
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(82,230,193,0.4)",
                  "0 0 0 6px rgba(82,230,193,0)",
                ],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                delay: 0.6 + i * 0.25,
              }}
            />
            <span className="node-label hidden whitespace-nowrap sm:block">{node.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
