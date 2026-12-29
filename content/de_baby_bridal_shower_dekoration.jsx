import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_de_baby_bridal_shower_dekoration() {
  const locale = "de",
    event = "shower";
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
            <span>{"Baby- & Bridal-Shower"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Niederlande & Deutschland"}</p>
              <h1>{"Baby Shower & Bridal Shower Dekoration"}</h1>
              <p>
                {
                  "Feiert ein neues Kapitel mit Blumen, liebevollen Details und einer einladenden Tischgestaltung. Wir entwickeln sanfte oder ausdrucksstarke Farben passend zur gefeierten Person und Location."
                }
              </p>
              <a className={"button"} href={"/de?event=shower#contact"}>
                {"Anfragen →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/baby-shower.webp"}
                alt={"Baby Shower mit pastellfarbenen Ballons, Blumen und Sofa"}
                fetchPriority={"high"}
              />
              <figcaption>{"Baby Shower Dekoration"}</figcaption>
            </figure>
          </section>
        </div>
        {"\n"}
        <section className={"shell shower-gallery"}>
          <figure>
            <img src={"/photos/bridal-shower.webp"} alt={"Bridal Shower mit rosa Blumen und beleuchtetem Hintergrund"} loading={"lazy"} />
            <figcaption>{"Bridal Shower Dekoration"}</figcaption>
          </figure>
        </section>
        <section className={"detail-intro"}>
          <div className={"shell detail-intro-grid"}>
            <div>
              <h2>{"Was wir gestalten"}</h2>
              <p style={{ marginTop: "20px" }}>
                {
                  "Teilt eure Ideen für Empfang, Desserttisch, Blumenhintergrund und Aufenthaltsbereiche mit uns. Gemeinsam wählen wir passende Blickfänge, ohne den Raum zu überladen."
                }
              </p>
              <a className={"textlink"} href={"/de/3d-eventdesign-studio?event=shower#studio"}>
                {"Virtuelles Designstudio entdecken →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Blumenkulisse"}</li>
                <li>{"Dessertgestaltung"}</li>
                <li>{"Willkommensdetails"}</li>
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
                {"Kann ich neutrale Farben oder Pastelltöne wählen?"}
              </summary>
              <p>
                {
                  "Ja. Teilt uns eure Wunschfarben und Stimmung mit, damit wir ein passendes Konzept besprechen können."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Eignet sich das Styling für eine kleine Feier zu Hause?"}
              </summary>
              <p>
                {
                  "Ja. Wir können den verfügbaren Raum besprechen und passende Details vorschlagen."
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
              <a href={"/de/henna-abend-trauung-dekoration"}>
                {"Henna-Abend & Trauung "}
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
            <a className={"button"} href={"/de?event=shower#contact"}>
              {"Anfragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
