import { notFound } from "next/navigation";
import {
  routes,
  legalSlugs,
  pageMetadata,
  validLocale,
} from "../../../lib/site.js";
import SitePage from "../../../components/SitePage.jsx";
import LegalPage, { legalCopy } from "../../../components/LegalPage.jsx";
function legalKind(locale, slug) {
  return Object.keys(legalSlugs[locale] || {}).find(
    (k) => legalSlugs[locale][k] === slug,
  );
}
export async function generateStaticParams({ params }) {
  const { locale } = params;
  return [
    ...Object.values(routes)
      .filter((p) => p.locale === locale && p.event)
      .map((p) => ({ slug: p.slug })),
    ...Object.values(legalSlugs[locale] || {}).map((slug) => ({ slug })),
  ];
}
export async function generateMetadata({ params }) {
  const { locale, slug } = await params,
    path = "/" + locale + "/" + slug,
    info = routes[path],
    kind = legalKind(locale, slug);
  if (info) return pageMetadata(info);
  if (kind) {
    const c = legalCopy[locale][kind];
    return pageMetadata(
      {
        locale,
        path,
        title: c.title + " | Maheer Events",
        description: c.description,
        image: "/img/hero-editorial.jpg",
      },
      kind,
    );
  }
  return {};
}
export default async function Page({ params }) {
  const { locale, slug } = await params,
    path = "/" + locale + "/" + slug;
  if (!validLocale(locale)) notFound();
  if (routes[path]) return <SitePage path={path} />;
  const kind = legalKind(locale, slug);
  if (kind) return <LegalPage locale={locale} kind={kind} />;
  notFound();
}
