import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <div className="swiss-container">
        <p className="text-sm font-medium text-accent">404</p>
        <h1 className="mt-3 max-w-2xl text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
          Page not found.
        </h1>
        <p className="mt-4 max-w-md text-sm text-ink-muted">
          This page doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Go home</span>
        </Link>
      </div>
    </section>
  );
}
