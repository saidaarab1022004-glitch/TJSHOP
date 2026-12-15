import type { Metadata, Viewport } from "next";
import { Readex_Pro } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { getI18n } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { WhatsAppButton } from "@/components/whatsapp-button";

// One family that covers both Arabic and Latin, so both languages share the same look.
const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  weight: "variable",
  variable: "--font-readex",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  const description =
    locale === "ar"
      ? "تسوق إلكترونيات، عطور، أزياء ومستلزمات المنزل مع التوصيل لجميع المدن والدفع عند الاستلام."
      : "Shop electronics, perfumes, fashion and home essentials with delivery to every city and cash on delivery.";
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: `${siteConfig.name} | ${locale === "ar" ? "الدفع عند الاستلام" : "Cash on delivery"}`, template: `%s | ${siteConfig.name}` },
    description,
    
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: locale === "ar" ? "ar_MA" : "en_US",
      description,

    },
    twitter: { card: "summary" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1210" },
  ],
};

// Runs before paint so the saved theme applies without a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('tj-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, t } = await getI18n();
  return (
    <html lang={locale} dir={t.dir} className={readex.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <I18nProvider locale={locale}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-fg">
            {locale === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main" className="min-h-[60vh]">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}
