import { origin } from "../lib/site.js";
export default function robots() {
  const base = origin();
  if (!base || process.env.SITE_NOINDEX === "true")
    return { rules: { userAgent: "*", allow: "/", disallow: "/api/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: base + "/sitemap.xml",
  };
}
