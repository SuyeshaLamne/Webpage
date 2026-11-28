"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { profile } from "@/lib/data";
import PipelineSignature from "./PipelineSignature";
import HeroVisual from "./HeroVisual";
import { startHoverTransition, stopHoverTransition } from "./night-valley/transitionState";
import { toggleAmbientMute } from "./night-valley/ambientAudio";
import { useInView } from "./night-valley/useInView";

export default function Hero() {
  const roles = profile.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [muted, setMuted] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, "200px");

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

  const onToggleSound = () => {
    const nowMuted = toggleAmbientMute();
    setMuted(nowMuted);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden text-center"
      style={
        {
          // The valley is always a night scene — pin the hero's text colors
          // to light-on-dark regardless of the site's light/dark toggle.
          "--bg": "#05070a",
          "--text": "#f3f6f9",
          "--muted": "#aab6c2",
          "--border": "rgba(243,246,249,0.3)",
          "--accent": "#52e6c1",
        } as CSSProperties
      }
    >
      <HeroVisual active={inView} />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 45%, rgba(9,13,19,0.35) 0%, rgba(9,13,19,0.12) 55%, rgba(9,13,19,0) 75%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center gap-5 max-w-3xl"
      >
        <div className="node-label h-5" style={{ color: "var(--accent)" }}>
          {text}
          <span className="animate-pulse">|</span>
        </div>

        <h1
          className="font-normal tracking-tight"
          style={{
            fontFamily: 'Antonio, "Arial Narrow", var(--font-display), sans-serif',
            fontSize: "clamp(3.2rem, 9vw, 7.4rem)",
            lineHeight: 0.92,
            letterSpacing: "-0.012em",
            color: "var(--text)",
          }}
        >
          Grown from data.
        </h1>

        <p className="text-base sm:text-lg leading-snug text-[var(--muted)] max-w-md">
          Rooted in data.
          <br />
          Built for what&apos;s next.
        </p>

        <a
          href="#projects"
          aria-label="See my work"
          onPointerEnter={startHoverTransition}
          onPointerLeave={stopHoverTransition}
          className="group mt-2 grid place-items-center h-14 w-14 rounded-full border-[1.5px] transition-colors hover:bg-[var(--accent)]"
          style={{ borderColor: "var(--accent)" }}
        >
          <ArrowRight size={20} className="text-[var(--accent)] transition-colors group-hover:text-[#06110d]" />
        </a>

        <div className="mt-8">
          <PipelineSignature />
        </div>
      </motion.div>

      <div className="pointer-events-auto absolute right-6 sm:right-11 bottom-6 sm:bottom-11 z-10 flex items-center gap-4">
        <span className="node-label hidden sm:inline" style={{ color: "var(--muted)" }}>
          scroll to wander
        </span>
        <span className="hidden sm:block h-6 w-px" style={{ background: "var(--border)" }} />
        <button
          onClick={onToggleSound}
          aria-pressed={!muted}
          aria-label="Ambient sound"
          className="grid place-items-center h-9 w-9 rounded-full border transition-colors hover:border-[var(--accent)]"
          style={{ borderColor: "var(--border)", color: "var(--text)" }}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </section>
  );
}
