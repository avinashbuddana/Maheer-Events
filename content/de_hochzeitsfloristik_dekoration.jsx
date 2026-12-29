import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_de_hochzeitsfloristik_dekoration() {
  const locale = "de",
    event = "wedding";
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
            <span>{"Hochzeiten"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Niederlande & Deutschland"}</p>
              <h1>{"Hochzeitsfloristik & Hochzeitsdekoration"}</h1>
              <p>
                {
                  "Das Hochzeitsstyling soll eure Geschichte widerspiegeln, statt aus Standarddekorationen zu bestehen. Blumen, Licht und unterschiedliche Texturen verbinden Trauung, Dinner und Empfang zu einem stimmigen Konzept."
                }
              </p>
              <a className={"button"} href={"/de?event=wedding#contact"}>
                {"Anfragen →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/maheer-wedding.webp"}
                alt={"Goldener Traubogen mit Rosen, Kerzen und Maheer Events Willkommensschild"}
                fetchPriority={"high"}
              />
              <figcaption className={"photo-tagline"}>
                <strong>{"Eure Liebesgeschichte in voller Blüte"}</strong>
                <small>{"3D-Designkonzept von Maheer Events"}</small>
              </figcaption>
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
                  "Ob Gartenhochzeit, historischer Festsaal oder intimes Dinner: Wir berücksichtigen Raum, Saisonblumen, Tischproportionen und die praktischen Anforderungen der Installation, bevor wir ein Konzept vorschlagen."
                }
              </p>
              <a className={"textlink"} href={"/de/3d-eventdesign-studio?event=wedding#studio"}>
                {"Virtuelles Designstudio entdecken →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Trauungsgestaltung"}</li>
                <li>{"Empfang & Tafeln"}</li>
                <li>{"Blumeninstallationen"}</li>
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
                {"Gestaltet ihr sowohl die Trauung als auch den Empfang?"}
              </summary>
              <p>
                {
                  "Ja, Farben, Materialien und wiederkehrende Blumendetails können beide Bereiche verbinden. Der genaue Umfang hängt von der Location ab."
                }
              </p>
            </details>
            <details>
              <summary>{"Wann sollten wir Hochzeitsblumen anfragen?"}</summary>
              <p>
                {
                  "Teilt uns Datum und Location möglichst früh mit, damit wir Verfügbarkeit und einen realistischen Aufbauplan besprechen können."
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
            <a className={"button"} href={"/de?event=wedding#contact"}>
              {"Anfragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
