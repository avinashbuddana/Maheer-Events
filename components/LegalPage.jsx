import { Header, Footer } from "./Shell.jsx";
import Interactions from "./Interactions.jsx";
import { dictionaries, email, phone } from "../lib/site.js";
export const legalCopy = {
  en: {
    privacy: {
      title: "Privacy notice",
      description:
        "How Maheer Events uses information submitted through its website.",
      sections: [
        [
          "Who is responsible?",
          "Maheer Events is the website operator. Contact: komal@maheerevents.com. Full registered business information must be confirmed before public launch.",
        ],
        [
          "What information is collected?",
          "The enquiry form collects your name, email address, optional telephone number, event details, venue, guest count, budget and message. The website remembers your selected language in a preference cookie. The hosting provider may process technical logs for delivery and security.",
        ],
        [
          "How is the information used?",
          "Your enquiry is transmitted via the website server to the Maheer Events email inbox so the team can answer your request, discuss styling and prepare a proposal. The virtual décor tool runs locally; it transfers a design description into the form only if you choose to enquire about it.",
        ],
        [
          "Who receives the information?",
          "The hosting and SMTP email providers process the information needed to deliver the site and email. Provider names, processing locations and any applicable international transfer arrangements must be confirmed before launch.",
        ],
        [
          "Retention and your choices",
          "Contact Maheer Events to request information about your data or ask for a correction or deletion. The final retention periods, responsible authority details and applicable data protection basis must be confirmed before publication.",
        ],
        [
          "Cookies and external services",
          "This website uses a language preference cookie; no advertising analytics are included in this version. Instagram links open an external service with its own privacy terms.",
        ],
      ],
    },
    legal: {
      title: "Legal notice",
      description: "Contact and business information for Maheer Events.",
      sections: [
        ["Website operator", "Maheer Events"],
        [
          "Business information",
          "Registered legal name, legal form, registered address, authorised representative, registration details and tax/VAT information are awaiting confirmation from the business owner. This page is a draft for completion before launch.",
        ],
        [
          "Image and design information",
          "Concept imagery and the virtual styling previews are illustrative and do not represent completed client events unless explicitly identified.",
        ],
      ],
    },
  },
  de: {
    privacy: {
      title: "Datenschutzhinweise",
      description:
        "Informationen zur Verarbeitung von Anfragen durch Maheer Events.",
      sections: [
        [
          "Wer ist verantwortlich?",
          "Maheer Events betreibt diese Website. Kontakt: komal@maheerevents.com. Die vollständigen Unternehmensangaben müssen vor Veröffentlichung bestätigt werden.",
        ],
        [
          "Welche Daten werden erfasst?",
          "Das Anfrageformular erfasst Name, E-Mail-Adresse, optional Telefonnummer, Veranstaltungsdetails, Location, Gästezahl, Budget und Nachricht. Die Website speichert die gewählte Sprache in einem Präferenz-Cookie. Der Hostinganbieter kann technische Protokolldaten zur Bereitstellung und Sicherheit verarbeiten.",
        ],
        [
          "Wofür werden die Daten verwendet?",
          "Die Anfrage wird über den Webserver an das E-Mail-Postfach von Maheer Events übermittelt, damit das Team antworten, das Styling besprechen und ein Angebot vorbereiten kann. Das virtuelle Dekorstudio arbeitet lokal; ein Konzept wird nur auf Wunsch in die Anfrage übernommen.",
        ],
        [
          "Wer erhält die Daten?",
          "Hosting- und SMTP-E-Mail-Anbieter verarbeiten die zur Bereitstellung erforderlichen Informationen. Anbieternamen, Verarbeitungsorte und etwaige internationale Übermittlungen müssen vor Veröffentlichung bestätigt werden.",
        ],
        [
          "Aufbewahrung und eure Möglichkeiten",
          "Kontaktiert Maheer Events für Auskunft, Berichtigung oder Löschung eurer Daten. Aufbewahrungsfristen, zuständige Aufsichtsbehörde und anwendbare Rechtsgrundlagen sind vor Veröffentlichung zu bestätigen.",
        ],
        [
          "Cookies und externe Dienste",
          "Diese Version verwendet ein Sprachpräferenz-Cookie und enthält kein Werbe-Tracking. Instagram-Links öffnen einen externen Dienst mit eigenen Datenschutzbedingungen.",
        ],
      ],
    },
    legal: {
      title: "Impressum",
      description: "Kontakt und Unternehmensangaben von Maheer Events.",
      sections: [
        ["Websitebetreiber", "Maheer Events"],
        [
          "Unternehmensangaben",
          "Rechtlicher Firmenname, Rechtsform, Geschäftsanschrift, vertretungsberechtigte Person, Registerangaben und Steuer-/Umsatzsteuerinformationen müssen vom Unternehmen bestätigt werden. Dieser Entwurf ist vor Veröffentlichung zu vervollständigen.",
        ],
        [
          "Bild- und Designhinweise",
          "Konzeptbilder und virtuelle Stylingvorschauen sind illustrativ und stellen keine abgeschlossenen Kundenprojekte dar, sofern nicht ausdrücklich anders gekennzeichnet.",
        ],
      ],
    },
  },
  nl: {
    privacy: {
      title: "Privacyverklaring",
      description:
        "Informatie over de verwerking van aanvragen door Maheer Events.",
      sections: [
        [
          "Wie is verantwoordelijk?",
          "Maheer Events beheert deze website. Contact: komal@maheerevents.com. De volledige geregistreerde bedrijfsgegevens moeten vóór publicatie worden bevestigd.",
        ],
        [
          "Welke gegevens worden verzameld?",
          "Het aanvraagformulier verzamelt naam, e-mailadres, optioneel telefoonnummer, evenementgegevens, locatie, aantal gasten, budget en bericht. De website onthoudt de gekozen taal in een voorkeurcookie. De hostingprovider kan technische loggegevens verwerken voor beschikbaarheid en beveiliging.",
        ],
        [
          "Waarvoor gebruiken we de gegevens?",
          "Je aanvraag gaat via de webserver naar het e-mailpostvak van Maheer Events om te kunnen reageren, styling te bespreken en een voorstel voor te bereiden. De virtuele decorstudio werkt lokaal; alleen op jouw verzoek wordt een concept aan de aanvraag toegevoegd.",
        ],
        [
          "Wie ontvangt de gegevens?",
          "Hosting- en SMTP-mailproviders verwerken de informatie die nodig is voor levering van de website en e-mail. Namen, verwerkingslocaties en eventuele internationale overdrachten moeten vóór publicatie worden bevestigd.",
        ],
        [
          "Bewaring en jouw keuzes",
          "Neem contact op met Maheer Events voor inzage, correctie of verwijdering van gegevens. Bewaartermijnen, bevoegde toezichthouder en toepasselijke grondslagen moeten vóór publicatie worden bevestigd.",
        ],
        [
          "Cookies en externe diensten",
          "Deze versie gebruikt een taalvoorkeurcookie en bevat geen advertentietracking. Instagram-links openen een externe dienst met eigen privacyvoorwaarden.",
        ],
      ],
    },
    legal: {
      title: "Bedrijfsgegevens",
      description: "Contact- en bedrijfsinformatie van Maheer Events.",
      sections: [
        ["Websitebeheerder", "Maheer Events"],
        [
          "Bedrijfsinformatie",
          "Geregistreerde bedrijfsnaam, rechtsvorm, vestigingsadres, vertegenwoordiger, registratiegegevens en belasting-/btw-informatie moeten nog door de eigenaar worden bevestigd. Dit concept moet vóór publicatie worden aangevuld.",
        ],
        [
          "Beeld- en ontwerpinformatie",
          "Conceptbeelden en virtuele stylingvoorbeelden zijn illustratief en tonen geen afgeronde klantenprojecten, tenzij uitdrukkelijk anders vermeld.",
        ],
      ],
    },
  },
};
export default function LegalPage({ locale, kind }) {
  const c = legalCopy[locale][kind];
  return (
    <>
      <a className="skip" href="#main">
        {dictionaries[locale].t.skip}
      </a>
      <Header locale={locale} legal={kind} />
      <main id="main" className="shell legal-page">
        <h1>{c.title}</h1>
        {c.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <p>
          <a href={"mailto:" + email}>{email}</a>
          <br />
          <a href={"tel:" + phone}>+49 163 1759541</a>
        </p>
      </main>
      <Footer locale={locale} />
      <Interactions />
    </>
  );
}
