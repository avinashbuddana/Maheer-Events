export const supported = ["en", "de", "nl"];
export function languageFromRequest({
  preference,
  country,
  acceptLanguage,
} = {}) {
  if (supported.includes(preference)) return preference;
  const c = (country || "").trim().toUpperCase();
  if (c === "DE") return "de";
  if (c === "NL") return "nl";
  if (c && c !== "XX" && c !== "T1" && c !== "ZZ") return "en";
  const langs = (acceptLanguage || "")
    .split(",")
    .map((part, i) => {
      const [code, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return {
        code: code.toLowerCase().split("-")[0],
        q: q ? Number(q.trim().slice(2)) : 1,
        i,
      };
    })
    .filter((x) => x.q > 0 && x.q <= 1)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  return langs.find((l) => supported.includes(l.code))?.code || "en";
}
