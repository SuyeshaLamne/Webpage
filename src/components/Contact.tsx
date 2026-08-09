"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio contact from ${name || "..."}`
  )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

  return (
    <section id="contact" className="px-6 py-24 max-w-4xl mx-auto">
      <SectionHeader
        node="contact"
        title="Let's talk"
        description="Open to full-time roles and interesting data/AI problems. The fastest way to reach me is email."
      />

      <div className="grid md:grid-cols-5 gap-6">
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3 card-surface rounded-2xl p-6 space-y-4"
        >
          <div>
            <label className="node-label block mb-1.5">name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg bg-transparent border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--accent)] outline-none"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="node-label block mb-1.5">email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="w-full rounded-lg bg-transparent border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--accent)] outline-none"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label className="node-label block mb-1.5">message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full rounded-lg bg-transparent border border-[var(--border)] px-3 py-2 text-sm focus:border-[var(--accent)] outline-none resize-none"
              placeholder="What's on your mind?"
            />
          </div>
          <a
            href={mailHref}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
            style={{ background: "var(--accent)", color: "#06110d" }}
          >
            Send message <Send size={14} />
          </a>
          <p className="text-xs text-[var(--muted)]">
            Opens your email client with this message pre-filled — no data is stored.
          </p>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-2 card-surface rounded-2xl p-6 flex flex-col gap-4"
        >
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 text-sm hover:text-[var(--accent)] transition-colors"
          >
            <Mail size={16} /> {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm hover:text-[var(--accent)] transition-colors"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm hover:text-[var(--accent)] transition-colors"
          >
            <Github size={16} /> GitHub
          </a>
          <div className="mt-auto pt-4 border-t border-[var(--border)] text-xs text-[var(--muted)] font-mono">
            {profile.location}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
