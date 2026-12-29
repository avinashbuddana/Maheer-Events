import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_de_verlobungsdekoration() {
  const locale = "de",
    event = "engagement";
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
            <span>{"Verlobungen"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Niederlande & Deutschland"}</p>
              <h1>{"Verlobungsdekoration & Heiratsantrag"}</h1>
              <p>
                {
                  "Eine Verlobung hat ihren eigenen emotionalen Moment. Für Antrag, Ringtausch oder Dinner entwerfen wir eine intime Kulisse mit Kerzenlicht, Blumen und persönlichen Details."
                }
              </p>
              <a className={"button"} href={"/de?event=engagement#contact"}>
                {"Anfragen →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/engagement-proposal.jpeg"}
                alt={"Verlobungsdekoration mit rosa und weißen Blumen und Kristallleuchtern"}
                fetchPriority={"high"}
              />
              <figcaption>{"Verlobungsdekoration"}</figcaption>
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
                  "Vom ruhigen Garten bis zur Familienfeier stellen wir die Hauptpersonen und den Raum in den Mittelpunkt. Teilt uns mit, ob eine private Überraschung oder eine größere Feier geplant ist, damit wir passende florale Akzente vorschlagen können."
                }
              </p>
              <a className={"textlink"} href={"/de/3d-eventdesign-studio?event=engagement#studio"}>
                {"Virtuelles Designstudio entdecken →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Antragskulisse"}</li>
                <li>{"Kerzenlicht"}</li>
                <li>{"Persönliche Details"}</li>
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
                {"Könnt ihr bei einem Überraschungsantrag helfen?"}
              </summary>
              <p>
                {
                  "Wir können ein diskretes Konzept sowie Zugang und Timing mit der organisierenden Person abstimmen."
                }
              </p>
            </details>
            <details>
              <summary>
                {
                  "Lässt sich die Dekoration für eine Familienverlobung anpassen?"
                }
              </summary>
              <p>
                {
                  "Ja. Blumenbögen, Tischdetails und Licht können auf die Gästezahl abgestimmt werden."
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
              <a href={"/de/geburtstagsdekoration"}>
                {"Geburtstage "}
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
            <a className={"button"} href={"/de?event=engagement#contact"}>
              {"Anfragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
