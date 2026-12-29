"use client";
import { useEffect, useRef, useState } from "react";
import { dictionaries, legalSlugs } from "../lib/site.js";
const copy = {
  en: {
    email: "Email address",
    phone: "Phone (optional)",
    budget: "Estimated budget (optional)",
    send: "Send enquiry",
    sending: "Sending…",
    success:
      "Thank you! Your enquiry has been sent. Maheer Events will be in touch.",
    error:
      "We could not send your enquiry. Please try again or email us directly.",
    rate: "Too many attempts. Please wait and try again later.",
    invalid: "Please check your details and try again.",
    consent:
      "I have read the privacy notice and agree that Maheer Events may use my details to respond to this enquiry.",
    privacy: "Read our privacy notice",
    fallback: "You can also contact us directly at",
  },
  de: {
    email: "E-Mail-Adresse",
    phone: "Telefon (optional)",
    budget: "Ungefähres Budget (optional)",
    send: "Anfrage senden",
    sending: "Wird gesendet…",
    success:
      "Vielen Dank! Eure Anfrage wurde gesendet. Maheer Events meldet sich bei euch.",
    error:
      "Die Anfrage konnte nicht gesendet werden. Bitte versucht es erneut oder schreibt uns direkt per E-Mail.",
    rate: "Zu viele Versuche. Bitte wartet und versucht es später erneut.",
    invalid: "Bitte überprüft eure Angaben und versucht es erneut.",
    consent:
      "Ich habe die Datenschutzhinweise gelesen und stimme zu, dass Maheer Events meine Daten zur Beantwortung der Anfrage verwendet.",
    privacy: "Datenschutzhinweise lesen",
    fallback: "Ihr könnt uns auch direkt schreiben:",
  },
  nl: {
    email: "E-mailadres",
    phone: "Telefoon (optioneel)",
    budget: "Geschat budget (optioneel)",
    send: "Aanvraag versturen",
    sending: "Bezig met verzenden…",
    success:
      "Bedankt! Je aanvraag is verstuurd. Maheer Events neemt contact met je op.",
    error:
      "Je aanvraag kon niet worden verstuurd. Probeer het opnieuw of stuur ons direct een e-mail.",
    rate: "Te veel pogingen. Wacht even en probeer het later opnieuw.",
    invalid: "Controleer je gegevens en probeer het opnieuw.",
    consent:
      "Ik heb de privacyverklaring gelezen en ga ermee akkoord dat Maheer Events mijn gegevens gebruikt om mijn aanvraag te beantwoorden.",
    privacy: "Lees onze privacyverklaring",
    fallback: "Je kunt ons ook rechtstreeks mailen via",
  },
};
export default function ContactForm({ locale }) {
  const { t, events } = dictionaries[locale],
    c = copy[locale];
  const [state, setState] = useState("idle");
  const typeSelect = useRef(null);
  useEffect(() => {
    const event = new URLSearchParams(window.location.search).get("event");
    if (typeSelect.current && events.some(item => item.id === event)) {
      typeSelect.current.value = event;
    }
  }, [events]);
  async function submit(e) {
    e.preventDefault();
    if (state === "sending") return;
    const f = e.currentTarget;
    if (!f.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(f));
    payload.locale = locale;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        f.reset();
        setState("success");
      } else
        setState(
          res.status === 429
            ? "rate"
            : res.status === 400
              ? "invalid"
              : "error",
        );
    } catch {
      setState("error");
    }
  }
  const failed = ["error", "rate", "invalid"].includes(state);
  return (
    <form id="enquiry" className="enquiry" onSubmit={submit}>
      <div className="fields">
        <label>
          {t.name}
          <input name="name" required autoComplete="name" maxLength={100} />
        </label>
        <label>
          {c.email}
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
          />
        </label>
        <label>
          {c.phone}
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
        <label>
          {t.eventType}
          <select ref={typeSelect} name="type" required defaultValue="">
            <option value="">{t.choose}</option>
            {events.map((ev) => (
              <option value={ev.id} key={ev.id}>
                {ev.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.date}
          <input type="date" name="date" />
        </label>
        <label>
          {t.guests}
          <input type="number" name="guests" min="1" max="2000" />
        </label>
        <label>
          {t.city}
          <input name="venue" autoComplete="address-level2" maxLength={200} />
        </label>
        <label>
          {c.budget}
          <input name="budget" maxLength={100} placeholder="EUR" />
        </label>
      </div>
      <label>
        {t.message}
        <textarea rows={5} name="message" required maxLength={4000} />
      </label>
      <div className="hp-field" aria-hidden="true">
        <label>
          Website
          <input name="website" autoComplete="off" tabIndex={-1} />
        </label>
      </div>
      <label className="contact-consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>
          {c.consent}{" "}
          <a
            href={"/" + locale + "/" + legalSlugs[locale].privacy}
            target="_blank"
            rel="noopener"
          >
            {c.privacy}
          </a>
        </span>
      </label>
      <button
        className="button cream-button"
        type="submit"
        disabled={state === "sending"}
      >
        {state === "sending" ? c.sending : c.send + " →"}
      </button>
      {state === "success" && (
        <p className="contact-status" role="status">
          {c.success}
        </p>
      )}
      {failed && (
        <p className="contact-status" role="alert">
          {c[state]}
        </p>
      )}
      <p className="privacy">
        {c.fallback}{" "}
        <a href="mailto:info@maheerevents.com">info@maheerevents.com</a>.
      </p>
    </form>
  );
}
