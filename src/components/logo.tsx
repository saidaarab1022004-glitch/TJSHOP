import Link from "next/link";
import { BrandMark } from "./brand-mark";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="TJ Store">
      <BrandMark className="size-10" />
      <span className={`flex-col leading-none ${compact ? "hidden sm:flex" : "flex"}`} dir="ltr">
        <span className="text-[19px] font-bold tracking-tight">TJ Store</span>
        <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-muted">تي جي ستور</span>
      </span>
    </Link>
  );
}
