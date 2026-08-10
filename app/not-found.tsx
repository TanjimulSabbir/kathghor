import Link from "next/link";
import { Home, Search, ArrowLeft, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 bg-bg/50">
      <div className="max-w-md w-full text-center">
        {/* Decorative Badge */}
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-pill bg-primary/10 border border-primary/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>Page Not Found</span>
        </div>

        {/* 404 Display Heading */}
        <h1 className="font-display text-6xl sm:text-7xl font-bold text-ink tracking-tight mb-2">
          4<span className="text-primary">0</span>4
        </h1>

        <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-3">
          Looking for Something Specific?
        </h2>

        <p className="text-xs sm:text-sm text-ink-soft leading-relaxed mb-8">
          The furniture piece or page you are looking for might have been moved, renamed, or is currently unavailable.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill bg-ink hover:bg-black text-white font-bold text-xs sm:text-sm px-6 py-3 shadow-card transition-all active:scale-95"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/#products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill bg-white border border-line hover:border-ink text-ink font-semibold text-xs sm:text-sm px-6 py-3 shadow-sm transition-all active:scale-95"
          >
            <Search className="h-4 w-4 text-ink-soft" />
            <span>Browse Products</span>
          </Link>
        </div>
      </div>
    </div>
  );
}