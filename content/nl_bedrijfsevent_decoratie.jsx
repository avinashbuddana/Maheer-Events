import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_nl_bedrijfsevent_decoratie() {
  const locale = "nl",
    event = "corporate";
  return (
    <>
      <a href={"#main"} className={"skip"}>
        {"Direct naar inhoud"}
      </a>
      <Header locale={locale} event={event} />
      <main id={"main"}>
        <div className={"shell service-page"}>
          <nav className={"breadcrumbs"} aria-label={"Breadcrumb"}>
            <a href={"/nl"}>{"Home"}</a>
            <span aria-hidden={"true"}>{"/"}</span>
            <a href={"/nl#events"}>{"Vieringen"}</a>
            <span aria-hidden={"true"}>{"/"}</span>
            <span>{"Bedrijfsevents"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Nederland & Duitsland"}</p>
              <h1>{"Bedrijfsevent decoratie & bloeminstallaties"}</h1>
              <p>
                {
                  "Creëer een bijzondere setting voor een merkevenement, productlancering, diner of bijeenkomst. We brengen een doordachte visuele richting in bloeminstallaties, entrees, tafeldecoratie en fotomomenten."
                }
              </p>
              <a className={"button"} href={"/nl?event=corporate#contact"}>
                {"Aanvragen →"}
              </a>
            </div>
            <figure className={"detail-photo"}>
              <img
                src={"/photos/corporate-3d.jpg"}
                alt={
                  "Bedrijfsevent decoratie & bloeminstallaties – 3D-ontwerpconcept"
                }
                fetchPriority={"high"}
              />
              <figcaption>{"3D-ontwerpconcept"}</figcaption>
            </figure>
          </section>
        </div>
        {"\n"}
        <section className={"detail-intro"}>
          <div className={"shell detail-intro-grid"}>
            <div>
              <h2>{"Wat we stylen"}</h2>
              <p style={{ marginTop: "20px" }}>
                {
                  "We beginnen met het doel van het evenement, merkkleuren, locatie en verwachte gastenstromen. Van één opvallende bloemeninstallatie tot een samenhangend locatieconcept: de omvang volgt de briefing."
                }
              </p>
              <a className={"textlink"} href={"/nl/3d-event-designstudio?event=corporate#studio"}>
                {"Ontdek de virtuele designstudio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Merkinstallatie"}</li>
                <li>{"Dinerstyling"}</li>
                <li>{"Entree & fotoplek"}</li>
              </ul>
              <p style={{ marginTop: "18px", fontSize: "14px" }}>
                {
                  "Afhankelijk van locatie, beschikbaarheid en persoonlijke offerte."
                }
              </p>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"shell detail-faq"}>
          <h2>{"Veelgestelde vragen"}</h2>
          <div>
            <details>
              <summary>
                {"Kunnen de bloemen aansluiten bij onze merkkleuren?"}
              </summary>
              <p>
                {
                  "Ja. Deel jullie merkrichtlijnen, dan kunnen we een stylingrichting bespreken die daarbij past."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Kunnen jullie alleen de entree of fotohoek stylen?"}
              </summary>
              <p>
                {
                  "Ja. Een voorstel kan zich richten op specifieke installaties of zones; de omvang wordt individueel bevestigd."
                }
              </p>
            </details>
          </div>
        </section>
        {"\n"}
        <section className={"related-section"}>
          <div className={"shell"}>
            <h2>{"Andere vieringen"}</h2>
            <div className={"related-list"}>
              <a href={"/nl/bruiloft-decoratie-bloemen"}>
                {"Bruiloften "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/nl/verloving-decoratie"}>
                {"Verlovingen "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/nl/verjaardag-decoratie"}>
                {"Verjaardagen "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/nl/mehndi-nikah-decoratie"}>
                {"Mehndi & Nikah "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/nl/baby-bridalshower-decoratie"}>
                {"Baby- & bridalshowers "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"detail-cta"}>
          <div className={"shell"}>
            <h2>{"Vertel ons over jouw plannen"}</h2>
            <a className={"button"} href={"/nl?event=corporate#contact"}>
              {"Aanvragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
