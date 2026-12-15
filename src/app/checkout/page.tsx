import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n/server";
import { CheckoutForm } from "@/components/checkout-form";
import { Container } from "@/components/section";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.checkout.title, robots: { index: false } };
}

export default async function CheckoutPage() {
  const { t } = await getI18n();
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.checkout.title}</h1>
      <p className="mt-2 text-muted">{t.checkout.subtitle}</p>
      <div className="mt-8"><CheckoutForm /></div>
    </Container>
  );
}
