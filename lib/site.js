import routeData from "../content/routes.json";
import en from "../content/en.json";
import nl from "../content/nl.json";
import de from "../content/de.json";
export const locales = ["en", "de", "nl"];
export const dictionaries = { en, de, nl };
export const routes = routeData.routes;
export const slugs = routeData.slugs;
export const phone = "+491631759541";
export const whatsapp = "https://wa.me/" + phone.slice(1);
export const email = "info@maheerevents.com";
export const social = "https://instagram.com/maheer.events";
export const legalSlugs = {
  en: { privacy: "privacy", legal: "legal-notice" },
  de: { privacy: "datenschutz", legal: "impressum" },
  nl: { privacy: "privacy", legal: "bedrijfsgegevens" },
};
export function validLocale(locale) {
  return locales.includes(locale);
}
/* Production domain, used when SITE_URL is not set. */
const SITE = "https://maheerevents.com";
export function origin() {
  try {
    const u = new URL(process.env.SITE_URL || SITE);
    return u.protocol === "https:" &&
      u.pathname === "/" &&
      !u.search &&
      !u.hash &&
      !u.username &&
      !u.password
      ? u.origin
      : null;
  } catch {
    return null;
  }
}
export function languagePaths(event, legal) {
  return Object.fromEntries(
    locales.map((l) => [
      l,
      legal
        ? "/" + l + "/" + legalSlugs[l][legal]
        : event
          ? "/" + l + "/" + slugs[event][l]
          : "/" + l,
    ]),
  );
}
export function pageMetadata(info, legal) {
  const base = origin(),
    variants = languagePaths(info.event, legal);
  const index = Boolean(base) && process.env.SITE_NOINDEX !== "true" && !legal;
  const absolute = (p) => base + p;
  return {
    title: info.title,
    description: info.description,
    robots: { index, follow: true },
    ...(base
      ? {
          metadataBase: new URL(base),
          alternates: {
            canonical: absolute(info.path),
            languages: {
              ...Object.fromEntries(
                locales.map((l) => [l, absolute(variants[l])]),
              ),
              "x-default": absolute(variants.en),
            },
          },
        }
      : {}),
    openGraph: {
      type: "website",
      siteName: "Maheer Events",
      title: info.title,
      description: info.description,
      locale: { en: "en_GB", de: "de_DE", nl: "nl_NL" }[info.locale],
      alternateLocale: locales
        .filter((l) => l !== info.locale)
        .map((l) => ({ en: "en_GB", de: "de_DE", nl: "nl_NL" })[l]),
      ...(base
        ? {
            url: absolute(info.path),
            images: [{ url: absolute(info.image), alt: info.title }],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: info.title,
      description: info.description,
      ...(base ? { images: [absolute(info.image)] } : {}),
    },
  };
}
export function schema(info) {
  const base = origin();
  if (!base || process.env.SITE_NOINDEX === "true") return null;
  const org = {
    "@type": "Organization",
    "@id": base + "/#organization",
    name: "Maheer Events",
    url: base,
    logo: base + "/img/logo-primary-maroon.svg",
    email,
    telephone: phone,
    sameAs: [social],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      name: "WhatsApp",
      url: whatsapp,
      telephone: phone,
      email,
      areaServed: ["NL", "DE"],
      availableLanguage: locales,
    },
    areaServed: [
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Germany" },
    ],
  };
  const website = {
    "@type": "WebSite",
    "@id": base + "/#website",
    url: base,
    name: "Maheer Events",
    publisher: { "@id": org["@id"] },
    inLanguage: locales,
  };
  const page = {
    "@type": "WebPage",
    "@id": base + info.path + "#page",
    url: base + info.path,
    name: info.title,
    description: info.description,
    inLanguage: info.locale,
    isPartOf: { "@id": website["@id"] },
    primaryImageOfPage: { "@type": "ImageObject", url: base + info.image },
  };
  const graph = [org, website, page];
  if (info.event) {
    const name = info.title.replace(" | Maheer Events", ""),
      url = base + info.path;
    graph.push(
      info.event === "studio"
        ? {
            "@type": "WebApplication",
            name,
            description: info.description,
            url,
            image: base + info.image,
            applicationCategory: "DesignApplication",
            operatingSystem: "Any",
            browserRequirements: "Requires JavaScript and WebGL",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
            inLanguage: info.locale,
            provider: { "@id": org["@id"] },
          }
        : {
            "@type": "Service",
            name,
            description: info.description,
            provider: { "@id": org["@id"] },
            areaServed: org.areaServed,
            url,
          },
    );
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: { en: "Home", de: "Startseite", nl: "Home" }[info.locale],
          item: base + "/" + info.locale,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: info.title.replace(" | Maheer Events", ""),
          item: base + info.path,
        },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
