"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import MobileDrawer from "./MobileDrawer";
import { useRouter } from "next/navigation";

export default function Header() {
        const router= useRouter();
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-[100] border-b border-line bg-white">
      <div className="wrap flex items-center justify-between gap-6 py-4">
        <MobileDrawer />

        <div className="flex items-center gap-0.5 font-display text-[23px] font-bold">
          <Link href="/">
            Kath<span className="text-primary">ghor</span>
          </Link>
        </div>

        <div className="hidden max-w-[480px] flex-1 items-center gap-2.5 rounded-lg border border-line bg-bg px-3.5 py-2.5 min-[961px]:flex">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search entire store here..."
            className="w-full border-none bg-transparent text-[13.5px] text-ink outline-none placeholder:text-ink-soft"
          />
        </div>

        <div className="flex items-center gap-[22px] text-[13px]">
          <Link
            href="/login"
            className="flex flex-col items-center gap-0.5 text-[11.5px] text-ink-soft transition-colors hover:text-ink"
          >
            <span className="text-[19px] text-ink">👤</span>
            Sign in
          </Link>
          <div className="relative flex flex-col items-center gap-0.5 text-[11.5px] text-ink-soft cursor-pointer" onClick={() => router.push("/cart")}>
            <span className="text-[19px] text-ink">🛒</span>
            Cart
            <span className="absolute -top-1 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
              {count}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
