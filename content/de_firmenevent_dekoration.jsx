import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_de_firmenevent_dekoration() {
  const locale = "de",
    event = "corporate";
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
            <span>{"Firmenevents"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Niederlande & Deutschland"}</p>
              <h1>{"Firmenevent Dekoration & Blumeninstallationen"}</h1>
              <p>
                {
                  "Schafft eine besondere Atmosphäre für Markenveranstaltungen, Produktlaunches, Dinner oder Firmenevents. Wir entwickeln eine visuelle Richtung für Blumeninstallationen, Eingangsdetails, Tischgestaltung und Fotomomente."
                }
              </p>
              <a className={"button"} href={"/de?event=corporate#contact"}>
                {"Anfragen →"}
              </a>
            </div>
            <figure className={"detail-photo"}>
              <img
                src={"/photos/corporate-3d.jpg"}
                alt={
                  "Firmenevent Dekoration & Blumeninstallationen – 3D-Designkonzept"
                }
                fetchPriority={"high"}
              />
              <figcaption>{"3D-Designkonzept"}</figcaption>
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
                  "Wir beginnen mit dem Ziel der Veranstaltung, Markenfarben, Location und Gästewegen. Von einer einzelnen floralen Installation bis zum gesamten Raumkonzept richtet sich der Umfang nach dem Briefing."
                }
              </p>
              <a className={"textlink"} href={"/de/3d-eventdesign-studio?event=corporate#studio"}>
                {"Virtuelles Designstudio entdecken →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Markeninstallation"}</li>
                <li>{"Dinner-Styling"}</li>
                <li>{"Eingang & Fotobereich"}</li>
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
                {"Können die Blumen zu unseren Markenfarben passen?"}
              </summary>
              <p>
                {
                  "Ja. Teilt uns eure Markenrichtlinien mit, um eine passende Stylingrichtung zu besprechen."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Gestaltet ihr auch nur den Eingangs- oder Fotobereich?"}
              </summary>
              <p>
                {
                  "Ja. Ein Angebot kann sich auf einzelne Installationen oder Bereiche konzentrieren; der Umfang wird individuell abgestimmt."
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
              <a href={"/de/mehndi-nikah-dekoration"}>
                {"Mehndi & Nikah "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/de/baby-bridal-shower-dekoration"}>
                {"Baby- & Bridal-Shower "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"detail-cta"}>
          <div className={"shell"}>
            <h2>{"Erzählt uns von euren Plänen"}</h2>
            <a className={"button"} href={"/de?event=corporate#contact"}>
              {"Anfragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
