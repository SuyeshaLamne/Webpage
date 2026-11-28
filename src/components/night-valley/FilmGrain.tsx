"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function FilmGrain() {
  const { theme } = useTheme();
  if (theme !== "dark") return null;
  return <div className="film-grain" aria-hidden="true" />;
}
