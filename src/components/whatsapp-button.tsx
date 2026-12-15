"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { useI18n } from "@/lib/i18n/client";

/** Shown only when NEXT_PUBLIC_WHATSAPP_NUMBER is set. */
export function WhatsAppButton() {
  const { t } = useI18n();
  // Product pages have a sticky buy bar at the bottom on phones; sit above it there.
  const lifted = usePathname().startsWith("/products/");
  if (!siteConfig.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp}
      className={`fixed ${lifted ? "bottom-24" : "bottom-4"} end-4 z-30 grid size-13 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition hover:scale-105 md:bottom-6`}
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
