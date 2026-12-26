import {
  dictionaries,
  languagePaths,
  legalSlugs,
  slugs,
  phone,
  email,
  social,
} from "../lib/site.js";
const contactLabels = {
  en: { privacy: "Privacy notice", legal: "Legal notice", home: "Home" },
  de: { privacy: "Datenschutz", legal: "Impressum", home: "Startseite" },
  nl: { privacy: "Privacyverklaring", legal: "Bedrijfsgegevens", home: "Home" },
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
          <a href={"tel:" + phone}>+49 163 1759541</a>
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
