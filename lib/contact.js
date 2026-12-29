const types = [
  "wedding",
  "engagement",
  "birthday",
  "mehndi",
  "shower",
  "corporate",
];
const eventNames = {
  wedding: "Wedding",
  engagement: "Engagement",
  birthday: "Birthday",
  mehndi: "Henna night / ceremony",
  shower: "Baby / bridal shower",
  corporate: "Corporate event",
};
export const RECIPIENT = "info@maheerevents.com";
export function validateContact(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const limits = {
    name: 100,
    email: 254,
    phone: 40,
    type: 30,
    date: 10,
    guests: 4,
    venue: 200,
    budget: 100,
    message: 4000,
    website: 300,
    consent: 10,
    locale: 2,
  };
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    const v = raw[key] ?? "";
    if (
      typeof v !== "string" ||
      v.length > max ||
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v)
    )
      return null;
    data[key] = v.trim();
  }
  if (data.website) return null;
  if (
    !data.name ||
    !data.message ||
    data.consent !== "yes" ||
    !types.includes(data.type) ||
    !["en", "de", "nl"].includes(data.locale)
  )
    return null;
  // Email can be safely used only as a single Reply-To address, never as sender.
  if (
    !/^[^\s<>,;"\\@]+@[^\s<>,;"\\@]+\.[^\s<>,;"\\@]+$/.test(data.email) ||
    /[\r\n]/.test(data.email)
  )
    return null;
  if (
    data.guests &&
    (!/^\d{1,4}$/.test(data.guests) ||
      Number(data.guests) < 1 ||
      Number(data.guests) > 2000)
  )
    return null;
  if (data.date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return null;
    const date = new Date(data.date + "T00:00:00Z");
    if (Number.isNaN(+date) || date.toISOString().slice(0, 10) !== data.date)
      return null;
  }
  return data;
}
export function makeMessage(data, from) {
  return {
    from,
    to: RECIPIENT,
    replyTo: data.email,
    subject: "Maheer Events — new " + eventNames[data.type] + " enquiry",
    text: [
      "New website enquiry",
      "Language: " + data.locale.toUpperCase(),
      "Name: " + data.name,
      "Email: " + data.email,
      "Phone: " + (data.phone || "Not provided"),
      "Event: " + eventNames[data.type],
      "Event date: " + (data.date || "Not decided"),
      "Guest count: " + (data.guests || "Not provided"),
      "Venue / city: " + (data.venue || "Not provided"),
      "Estimated budget: " + (data.budget || "Not provided"),
      "Privacy acknowledgement: yes",
      "",
      "Vision / message:",
      data.message,
    ].join("\n"),
  };
}
// Bounded, per-instance abuse protection. Add shared/edge limits for multiple replicas.
const attempts = new Map();
export function checkRate(key, now = Date.now()) {
  for (const [k, v] of attempts) if (v.expires <= now) attempts.delete(k);
  let entry = attempts.get(key);
  if (!entry) {
    if (attempts.size >= 10000) return false;
    entry = { count: 0, expires: now + 15 * 60 * 1000 };
    attempts.set(key, entry);
  }
  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}
export function smtpOptions(env = process.env) {
  const {
    SMTP_HOST: host,
    SMTP_USER: user,
    SMTP_PASS: pass,
    SMTP_FROM: from,
  } = env;
  const port = Number(env.SMTP_PORT || 587);
  if (
    !host ||
    !user ||
    !pass ||
    !from ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  )
    return null;
  const secure =
    env.SMTP_SECURE === "true" || (env.SMTP_SECURE !== "false" && port === 465);
  return {
    from,
    transport: {
      host,
      port,
      secure,
      requireTLS: !secure,
      auth: { user, pass },
      connectionTimeout: 12000,
      greetingTimeout: 10000,
      socketTimeout: 18000,
      disableFileAccess: true,
      disableUrlAccess: true,
    },
  };
}
