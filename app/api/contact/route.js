import nodemailer from "nodemailer";
import {
  validateContact,
  makeMessage,
  checkRate,
  smtpOptions,
} from "../../../lib/contact.js";
export const runtime = "nodejs";
const MAX = 20000;
function respond(code, error) {
  return Response.json(error ? { ok: false, error } : { ok: true }, {
    status: code,
    headers: { "Cache-Control": "no-store" },
  });
}
async function readBody(request) {
  if (Number(request.headers.get("content-length")) > MAX || !request.body)
    return null;
  const reader = request.body.getReader();
  let size = 0;
  const parts = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX) {
        await reader.cancel();
        return null;
      }
      parts.push(value);
    }
    return JSON.parse(Buffer.concat(parts).toString("utf8"));
  } catch {
    return null;
  }
}
export async function POST(request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.startsWith("application/json"))
    return respond(415, "unsupported_media_type");
  const origin = request.headers.get("origin");
  const base = process.env.SITE_URL?.replace(/\/$/, "");
  if (origin) {
    let allowed = false;
    try {
      const parsed = new URL(origin);
      allowed =
        ["http:", "https:"].includes(parsed.protocol) &&
        (origin === base ||
          origin === new URL(request.url).origin ||
          parsed.host === request.headers.get("host"));
    } catch {}
    if (!allowed) return respond(403, "forbidden");
  }
  // If deployed behind a proxy, configure it to overwrite these headers with the actual client IP.
  const key = (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "unknown"
  )
    .trim()
    .slice(0, 128);
  if (!checkRate(key)) return respond(429, "rate_limit");
  const raw = await readBody(request);
  const data = validateContact(raw);
  if (!data) return respond(400, "invalid_request");
  const config = smtpOptions();
  if (!config) return respond(503, "email_unavailable");
  try {
    const transporter = nodemailer.createTransport(config.transport);
    const result = await transporter.sendMail(makeMessage(data, config.from));
    if (!result.accepted?.length) return respond(502, "delivery_failed");
    return respond(200);
  } catch {
    // No enquiry text, email addresses, authentication secrets or SMTP details logged.
    console.error("Maheer contact: SMTP delivery failed");
    return respond(502, "delivery_failed");
  }
}
