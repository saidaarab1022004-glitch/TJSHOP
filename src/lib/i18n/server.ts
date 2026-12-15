import "server-only";
import { cookies } from "next/headers";
import type { Locale } from "../types";
import { dictionaries } from "./dictionaries";

export const LOCALE_COOKIE = "tj-locale";

export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return value === "en" ? "en" : "ar";
}

export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
