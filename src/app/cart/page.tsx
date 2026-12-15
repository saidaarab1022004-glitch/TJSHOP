import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { CartPageClient } from "@/components/cart-page";
import { Container } from "@/components/section";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.cart.title, robots: { index: false } };
}

export default async function CartPage() {
  const { t } = await getI18n();
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">{t.cart.title}</h1>
      <CartPageClient />
    </Container>
  );
}
