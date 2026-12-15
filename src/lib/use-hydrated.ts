"use client";

import { useEffect, useState } from "react";

/** True after the first client render. Used to read localStorage-backed state without hydration mismatches. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
