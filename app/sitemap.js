import { routes, origin, languagePaths } from "../lib/site.js";
export default function sitemap() {
  const base = origin();
  if (!base || process.env.SITE_NOINDEX === "true") return [];
  return Object.values(routes).map((p) => ({
    url: base + p.path,
    images: [base + p.image],
    alternates: {
      languages: {
        ...Object.fromEntries(
          Object.entries(languagePaths(p.event)).map(([l, path]) => [
            l,
            base + path,
          ]),
        ),
        "x-default": base + languagePaths(p.event).en,
      },
    },
    changeFrequency: p.event ? "monthly" : "weekly",
    priority: p.event ? 0.8 : 1,
  }));
}
