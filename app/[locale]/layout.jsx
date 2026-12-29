import "../../components/hero/hero.css";
import { notFound } from "next/navigation";
import { locales, validLocale } from "../../lib/site.js";
export const viewport = {
  themeColor: "#6C423E",
  width: "device-width",
  initialScale: 1,
};
export const metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export default async function Layout({ children, params }) {
  const { locale } = await params;
  if (!validLocale(locale)) notFound();
  return (
    <html lang={locale}>
      <head>
        <link rel="stylesheet" href="/assets/style.css" />
        <link
          rel="preload"
          href="/fonts/jost_400regular.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/cormorantgaramond_400regular.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
