"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";
import { profile } from "@/lib/data";
import PipelineSignature from "./PipelineSignature";

export default function Hero() {
  const roles = profile.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 35 : 65;
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full opacity-[0.15] blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, var(--accent-2) 45%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center gap-6 max-w-3xl"
      >
        <div className="h-20 w-20 rounded-2xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center font-display text-2xl font-semibold">
          SL
        </div>

        <div className="node-label">portfolio / suyesha-lamne</div>

        <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight">
          {profile.name}
        </h1>

        <div className="h-8 font-mono text-base sm:text-lg" style={{ color: "var(--accent)" }}>
          {text}
          <span className="animate-pulse">|</span>
        </div>

        <p className="text-base sm:text-lg text-[var(--muted)] max-w-xl">
          {profile.tagline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <a
            href="#resume"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
            style={{ background: "var(--accent)", color: "#06110d" }}
          >
            View Resume <ArrowRight size={14} />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
          >
            Contact Me
          </a>
        </div>

        <div className="flex items-center gap-4 mt-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--muted)] hover:text-[var(--text)] transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] hover:text-[var(--text)] transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-[var(--muted)] hover:text-[var(--text)] transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>

        <div className="mt-10">
          <PipelineSignature />
        </div>
      </motion.div>
    </section>
  );
}
