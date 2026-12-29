import {
  dictionaries,
  languagePaths,
  legalSlugs,
  slugs,
  whatsapp,
  phone,
  email,
  social,
} from "../lib/site.js";
const contactLabels = {
  en: { whatsapp: "Chat with us on WhatsApp", or: "or", call: "call", privacy: "Privacy notice", legal: "Legal notice", home: "Home" },
  de: { whatsapp: "Schreibt uns auf WhatsApp", or: "oder", call: "Anruf", privacy: "Datenschutz", legal: "Impressum", home: "Startseite" },
  nl: { whatsapp: "Chat met ons via WhatsApp", or: "of", call: "bel", privacy: "Privacyverklaring", legal: "Bedrijfsgegevens", home: "Home" },
};
export function Header({ locale, event, legal }) {
  const { t } = dictionaries[locale],
    home = "/" + locale,
    paths = languagePaths(event, legal);
  const link = (fragment) => home + fragment;
  const contact = event === "studio"
    ? "#contact"
    : event
    ? home + "?event=" + event + "#contact"
    : link("#contact");
  return (
    <header className="header">
      <div className="shell nav-shell">
        <a className="brand" href={home} aria-label="Maheer Events">
          <img src="/img/logo-secondary-maroon.svg" alt="Maheer Events" />
        </a>
        <nav id="nav" aria-label={t.menu}>
          <a href={link("#events")}>{t.events}</a>
          <a href={link("#gallery")}>{t.gallery}</a>
          <a href={link("#about")}>{t.about}</a>
          <a href={link("/" + slugs.studio[locale])}>{t.studio}</a>
          <a href={contact} className="mobile-enq">
            {t.contact}
          </a>
        </nav>
        <div className="nav-actions">
          <div className="languages" aria-label="Language / Taal / Sprache">
            {["nl", "en", "de"].map((l) => (
              <a
                key={l}
                lang={l}
                hrefLang={l}
                href={paths[l]}
                aria-current={l === locale ? "page" : undefined}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <a href={contact} className="button compact desktop-enq">
            {t.contact} <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-controls="nav"
            aria-expanded="false"
            aria-label={t.menu}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
export function Footer({ locale }) {
  const { t } = dictionaries[locale],
    home = "/" + locale,
    labels = contactLabels[locale];
  return (
    <footer>
      <div className="shell footer-grid">
        <div>
          <a href={home}>
            <img src="/img/logo-primary-maroon.svg" alt="Maheer Events" />
          </a>
          <p>{t.footer}</p>
        </div>
        <nav aria-label={t.menu}>
          <a href={home + "#events"}>{t.events}</a>
          <a href={home + "#gallery"}>{t.gallery}</a>
          <a href={home + "#about"}>{t.about}</a>
          <a href={home + "/" + slugs.studio[locale]}>{t.studio}</a>
          <a href={home + "#contact"}>{t.contact}</a>
        </nav>
        <div className="footer-loc">
          <p>{t.region}</p>
          <div className="footer-phone">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <span>{labels.or}</span>
            <a href={"tel:" + phone}>{labels.call} +49 163 1759541</a>
          </div>
          <a href={"mailto:" + email}>{email}</a>
          <a href={social} target="_blank" rel="noopener noreferrer">
            Instagram →
          </a>
        </div>
      </div>
      <div className="shell copyright footer-legal">
        <span>© {new Date().getFullYear()} Maheer Events</span>
        <nav aria-label={labels.legal}>
          <a href={home + "/" + legalSlugs[locale].privacy}>{labels.privacy}</a>
          <a href={home + "/" + legalSlugs[locale].legal}>{labels.legal}</a>
        </nav>
      </div>
      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label={labels.whatsapp} title={labels.whatsapp}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
      </a>
    </footer>
  );
}
const faq = {
  en: {
    title: "Frequently asked questions",
    items: [
      [
        "Where do you work?",
        "Maheer Events specialises in celebrations in the Netherlands and Germany. Send us your venue or city to discuss availability.",
      ],
      [
        "How do I receive a quote?",
        "Tell us your date, venue, guest count and wishes. We will discuss the concept and tailor a proposal to the scope of your celebration.",
      ],
      [
        "Can I share a styling concept before the consultation?",
        "Yes. Use our virtual décor studio to create a concept and carry it into your enquiry. The studio is illustrative; final details are discussed personally.",
      ],
      [
        "How early should I enquire?",
        "Share your date as soon as you know it so we can discuss availability and the practical requirements of your venue.",
      ],
    ],
  },
  de: {
    title: "Häufig gestellte Fragen",
    items: [
      [
        "Wo seid ihr tätig?",
        "Maheer Events gestaltet Anlässe in Deutschland und den Niederlanden. Teilt uns die Location oder Stadt mit, damit wir die Verfügbarkeit besprechen können.",
      ],
      [
        "Wie erhalte ich ein Angebot?",
        "Teilt uns Datum, Location, Gästezahl und Wünsche mit. Wir besprechen das Konzept und erstellen ein individuelles Angebot für euren Anlass.",
      ],
      [
        "Kann ich vor der Beratung ein Konzept teilen?",
        "Ja. Erstellt im virtuellen Dekorstudio eine Idee und übernehmt sie in eure Anfrage. Die Darstellung ist illustrativ; Details besprechen wir persönlich.",
      ],
      [
        "Wann sollte ich anfragen?",
        "Teilt uns euer Datum möglichst früh mit, damit wir Verfügbarkeit und Anforderungen der Location besprechen können.",
      ],
    ],
  },
  nl: {
    title: "Veelgestelde vragen",
    items: [
      [
        "Waar zijn jullie actief?",
        "Maheer Events verzorgt vieringen in Nederland en Duitsland. Deel je locatie of stad om de beschikbaarheid te bespreken.",
      ],
      [
        "Hoe ontvang ik een offerte?",
        "Vertel ons je datum, locatie, aantal gasten en wensen. We bespreken het concept en maken een voorstel op maat.",
      ],
      [
        "Kan ik vooraf een stylingconcept delen?",
        "Ja. Maak een idee in de virtuele decorstudio en voeg het toe aan je aanvraag. De weergave is illustratief; de details bespreken we persoonlijk.",
      ],
      [
        "Hoe vroeg moet ik aanvragen?",
        "Deel je datum zodra je die weet, zodat we de beschikbaarheid en praktische locatievereisten kunnen bespreken.",
      ],
    ],
  },
};
export function HomeFAQ({ locale }) {
  const f = faq[locale];
  return (
    <section className="section shell home-faq">
      <h2>{f.title}</h2>
      <div className="faq-grid">
        {f.items.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
