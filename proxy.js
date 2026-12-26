import { NextResponse } from "next/server";
import { languageFromRequest, supported } from "./lib/locale.js";
export function proxy(req) {
  const path = req.nextUrl.pathname;
  if (path === "/") {
    // Hosting edge must inject these headers; no external geolocation calls.
    const country =
      req.headers.get("cf-ipcountry") ||
      req.headers.get("x-vercel-ip-country") ||
      req.headers.get("cloudfront-viewer-country") ||
      req.headers.get("x-country-code");
    const lang = languageFromRequest({
      preference: req.cookies.get("maheer_locale")?.value,
      country,
      acceptLanguage: req.headers.get("accept-language"),
    });
    const target = req.nextUrl.clone();
    target.pathname = "/" + lang;
    const response = NextResponse.redirect(target, 307);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set(
      "Vary",
      "Accept-Language, Cookie, CF-IPCountry, X-Vercel-IP-Country, CloudFront-Viewer-Country, X-Country-Code",
    );
    return response;
  }
  const lang = path.split("/")[1];
  const response = NextResponse.next();
  if (
    supported.includes(lang) &&
    req.cookies.get("maheer_locale")?.value !== lang
  )
    response.cookies.set("maheer_locale", lang, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      secure: req.nextUrl.protocol === "https:",
      httpOnly: true,
    });
  return response;
}
export const config = {
  matcher: ["/", "/en/:path*", "/de/:path*", "/nl/:path*"],
};
