"use client";

import { useI18n } from "@/lib/i18n/client";
import { TrustBadges } from "./trust-badges";

export function TrustBadgesClient() {
  const { t } = useI18n();
  return <TrustBadges t={t} compact />;
}
