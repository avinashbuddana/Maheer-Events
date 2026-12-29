import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_de_geburtstagsdekoration() {
  const locale = "de",
    event = "birthday";
  return (
    <>
      <a href={"#main"} className={"skip"}>
        {"Zum Inhalt springen"}
      </a>
      <Header locale={locale} event={event} />
      <main id={"main"}>
        <div className={"shell service-page"}>
          <nav className={"breadcrumbs"} aria-label={"Breadcrumb"}>
            <a href={"/de"}>{"Startseite"}</a>
            <span aria-hidden={"true"}>{"/"}</span>
            <a href={"/de#events"}>{"Anlässe"}</a>
            <span aria-hidden={"true"}>{"/"}</span>
            <span>{"Geburtstage"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Niederlande & Deutschland"}</p>
              <h1>{"Geburtstagsdekoration & Feststyling"}</h1>
              <p>
                {
                  "Ein besonderer Geburtstag verdient einen Rahmen, der zur gefeierten Person passt. Wir verbinden eine ausdrucksstarke Kulisse, Tischdetails, Blumen und Licht zu einer persönlichen Farbwelt."
                }
              </p>
              <a className={"button"} href={"/de?event=birthday#contact"}>
                {"Anfragen →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/birthday-styling.webp"}
                alt={"Geburtstagsfeier mit Ballonbogen und Kuchen"}
                fetchPriority={"high"}
              />
              <figcaption>{"Geburtstagsdekoration"}</figcaption>
            </figure>
          </section>
        </div>
        {"\n"}
        <section className={"detail-intro"}>
          <div className={"shell detail-intro-grid"}>
            <div>
              <h2>{"Was wir gestalten"}</h2>
              <p style={{ marginTop: "20px" }}>
                {
                  "Ob intimes Dinner oder größere Geburtstagsfeier: Wir besprechen Location, Gäste, gewünschte Atmosphäre und wichtige Momente wie Torte oder Empfang. Darauf bauen wir das Konzept auf."
                }
              </p>
              <a className={"textlink"} href={"/de/3d-eventdesign-studio?event=birthday#studio"}>
                {"Virtuelles Designstudio entdecken →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Statement-Kulisse"}</li>
                <li>{"Torten- & Tischgestaltung"}</li>
                <li>{"Stimmungslicht"}</li>
              </ul>
              <p style={{ marginTop: "18px", fontSize: "14px" }}>
                {
                  "Abhängig von Location, Verfügbarkeit und individuellem Angebot."
                }
              </p>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"shell detail-faq"}>
          <h2>{"Häufig gestellte Fragen"}</h2>
          <div>
            <details>
              <summary>
                {"Gestaltet ihr Geburtstage für Erwachsene und Familienfeiern?"}
              </summary>
              <p>
                {
                  "Ja. Wir besprechen den Anlass und die Gäste, um eine passende visuelle Richtung zu entwickeln."
                }
              </p>
            </details>
            <details>
              <summary>{"Kann die Farbwelt zu einem Thema passen?"}</summary>
              <p>
                {
                  "Teilt uns eure Inspiration und Wunschfarben mit. Wir können daraus ein harmonisches Konzept entwickeln."
                }
              </p>
            </details>
          </div>
        </section>
        {"\n"}
        <section className={"related-section"}>
          <div className={"shell"}>
            <h2>{"Weitere Anlässe"}</h2>
            <div className={"related-list"}>
              <a href={"/de/hochzeitsfloristik-dekoration"}>
                {"Hochzeiten "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/de/verlobungsdekoration"}>
                {"Verlobungen "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/de/henna-abend-trauung-dekoration"}>
                {"Henna-Abend & Trauung "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/de/baby-bridal-shower-dekoration"}>
                {"Baby- & Bridal-Shower "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/de/firmenevent-dekoration"}>
                {"Firmenevents "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"detail-cta"}>
          <div className={"shell"}>
            <h2>{"Erzählt uns von euren Plänen"}</h2>
            <a className={"button"} href={"/de?event=birthday#contact"}>
              {"Anfragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
