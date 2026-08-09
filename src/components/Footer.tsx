import { Github, Linkedin, Mail } from "lucide-react";
import { profile, nav } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-[var(--border)] mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-semibold">
            {profile.name}
            <span style={{ color: "var(--accent)" }}>.</span>
          </span>
          <span className="text-xs text-[var(--muted)]">
            © {new Date().getFullYear()} — built with care.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={16} className="text-[var(--muted)] hover:text-[var(--text)] transition-colors" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} className="text-[var(--muted)] hover:text-[var(--text)] transition-colors" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={16} className="text-[var(--muted)] hover:text-[var(--text)] transition-colors" />
          </a>
        </div>
      </div>
    </footer>
  );
}
