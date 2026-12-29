import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_de_mehndi_nikah_dekoration() {
  const locale = "de",
    event = "mehndi";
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
            <span>{"Henna-Abend & Trauung"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Niederlande & Deutschland"}</p>
              <h1>{"Deko für Henna-Abend & Trauung"}</h1>
              <p>
                {
                  "Vom farbenfrohen Henna-Abend bis zur dezenten Trauung verbinden wir Tradition mit persönlichem Geschmack: florale Bühnen, feine Girlanden, Sitzbereiche und stimmungsvolle Laternen."
                }
              </p>
              <a className={"button"} href={"/de?event=mehndi#contact"}>
                {"Anfragen →"}
              </a>
            </div>
            <figure className={"detail-photo"}>
              <img
                src={"/photos/henna-ceremony-stage.jpeg"}
                alt={"Bühne für Henna-Abend und Trauung mit goldenen Stühlen, Blumen und einem dekorativen Bogen"}
                fetchPriority={"high"}
              />
              <figcaption>{"Bühne für Henna-Abend und Trauung"}</figcaption>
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
                  "Teilt uns die Traditionen, Farben und den Ablauf mit, die für eure Familie wichtig sind. Wir besprechen Bühne, Fotobereiche, Blumen und die Wege der Gäste, statt einen einheitlichen Look vorzugeben."
                }
              </p>
              <a className={"textlink"} href={"/de/3d-eventdesign-studio?event=mehndi#studio"}>
                {"Virtuelles Designstudio entdecken →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Bühne & Schaukel"}</li>
                <li>{"Girlanden & Blumen"}</li>
                <li>{"Laternen & Sitzbereiche"}</li>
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
                {"Kann das Design unsere Traditionen berücksichtigen?"}
              </summary>
              <p>
                {
                  "Ja. Wir beginnen damit, den Wünschen der Familie und den Anforderungen der Zeremonie zuzuhören."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Können Henna-Abend und Trauung unterschiedliche Farbwelten haben?"}
              </summary>
              <p>
                {
                  "Ja. Jeder Anlass kann seine eigene Gestaltung erhalten und auf Wunsch einzelne Designelemente teilen."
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
              <a href={"/de/geburtstagsdekoration"}>
                {"Geburtstage "}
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
            <a className={"button"} href={"/de?event=mehndi#contact"}>
              {"Anfragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
