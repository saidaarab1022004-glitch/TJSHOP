import { Headphones, RefreshCcw, Truck, Wallet } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function TrustBadges({ t, compact = false }: { t: Dictionary; compact?: boolean }) {
  const items = [
    { icon: Wallet, label: t.trust.cod },
    { icon: Truck, label: t.trust.delivery },
    { icon: RefreshCcw, label: t.trust.returns },
    { icon: Headphones, label: t.trust.support },
  ];
  return (
    <ul className={`grid grid-cols-2 gap-2 ${compact ? "" : "sm:grid-cols-4"}`}>
      {items.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2.5 text-xs font-medium sm:text-sm">
          <Icon className="size-4 shrink-0 text-brand-ink" aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );
}
