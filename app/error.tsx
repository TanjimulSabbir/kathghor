"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("App Error Boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 bg-bg/50">
      <div className="max-w-md w-full text-center">
        {/* Error Badge */}
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-pill bg-sale/10 border border-sale/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sale">
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>Something went wrong</span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-3">
          Unexpected Error Occurred
        </h1>

        <p className="text-xs sm:text-sm text-ink-soft leading-relaxed mb-8">
          We experienced an issue while loading this page. Please try refreshing or return back to safety.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill bg-primary hover:bg-primary-deep text-white font-bold text-xs sm:text-sm px-6 py-3 shadow-card transition-all active:scale-95"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill bg-white border border-line hover:border-ink text-ink font-semibold text-xs sm:text-sm px-6 py-3 shadow-sm transition-all active:scale-95"
          >
            <Home className="h-4 w-4 text-ink-soft" />
            <span>Go to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}