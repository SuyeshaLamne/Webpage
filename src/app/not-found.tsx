import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center gap-4">
      <div className="node-label">error / node-not-found</div>
      <h1 className="font-display text-6xl font-semibold">404</h1>
      <p className="text-[var(--muted)] max-w-sm">
        This route isn&apos;t part of the pipeline. Let&apos;s get you back to the source.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium mt-2"
        style={{ background: "var(--accent)", color: "#06110d" }}
      >
        Back to home
      </Link>
    </div>
  );
}
