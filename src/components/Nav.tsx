"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun, Menu, X, ArrowUp } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { nav } from "@/lib/data";

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60]"
        style={{ scaleX, background: "var(--accent)" }}
      />
      <header className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-4xl">
        <nav className="glass rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between">
          <a
            href="#home"
            className="font-display font-semibold text-sm tracking-tight"
          >
            SL<span style={{ color: "var(--accent)" }}>.</span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="h-8 w-8 rounded-lg border border-[var(--border)] flex items-center justify-center hover:border-[var(--accent)] transition-colors"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden h-8 w-8 rounded-lg border border-[var(--border)] flex items-center justify-center"
            >
              {open ? <X size={14} /> : <Menu size={14} />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="md:hidden glass rounded-2xl mt-2 p-4 flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[var(--muted)] hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 h-10 w-10 rounded-full glass flex items-center justify-center hover:border-[var(--accent)] transition-colors"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </>
  );
}
