import { getI18n } from "@/lib/i18n/server";
import { Container } from "@/components/section";
import { ButtonLink } from "@/components/ui/button";

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <Container className="py-24 text-center">
      <p className="text-7xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-bold">{t.notFound.title}</h1>
      <p className="mt-2 text-muted">{t.notFound.text}</p>
      <ButtonLink href="/" size="lg" className="mt-8">{t.notFound.back}</ButtonLink>
    </Container>
  );
}
