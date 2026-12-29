import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_nl_verloving_decoratie() {
  const locale = "nl",
    event = "engagement";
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
            <span>{"Verlovingen"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Nederland & Duitsland"}</p>
              <h1>{"Verloving & aanzoek decoratie"}</h1>
              <p>
                {
                  "Een verloving heeft een eigen emotioneel ritme. We ontwerpen een intieme achtergrond voor het aanzoek, de ringuitwisseling of het diner, met zorgvuldig gekozen kaarslicht, bloemen en persoonlijke details."
                }
              </p>
              <a className={"button"} href={"/nl?event=engagement#contact"}>
                {"Aanvragen →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/engagement-proposal.jpeg"}
                alt={"Verlovingsdecoratie met roze en witte bloemen en kristallen kroonluchters"}
                fetchPriority={"high"}
              />
              <figcaption>{"Verlovingsdecoratie"}</figcaption>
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
                  "Van een rustige tuin tot een familiefeest: de styling kan de hoofdpersoon en de ruimte centraal stellen. Vertel of het om een privéverrassing of een bijeenkomst gaat, zodat we passende bloemdetails en blikvangers kunnen voorstellen."
                }
              </p>
              <a className={"textlink"} href={"/nl/3d-event-designstudio?event=engagement#studio"}>
                {"Ontdek de virtuele designstudio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Aanzoekachtergrond"}</li>
                <li>{"Kaarslicht"}</li>
                <li>{"Persoonlijke details"}</li>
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
                {"Kunnen jullie helpen bij een verrassingsaanzoek?"}
              </summary>
              <p>
                {
                  "We kunnen een discreet concept, toegang tot de locatie en timing bespreken met degene die de verrassing organiseert."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Kan de decoratie worden aangepast voor een familieverloving?"}
              </summary>
              <p>
                {
                  "Ja. We kunnen een bloemenboog, tafeldetails en verlichting voorstellen die passen bij het aantal gasten."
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
              <a href={"/nl/verjaardag-decoratie"}>
                {"Verjaardagen "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/nl/henna-avond-ceremonie-decoratie"}>
                {"Henna-avond & ceremonie "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/nl/baby-bridalshower-decoratie"}>
                {"Baby- & bridalshowers "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/nl/bedrijfsevent-decoratie"}>
                {"Bedrijfsevents "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"detail-cta"}>
          <div className={"shell"}>
            <h2>{"Vertel ons over jouw plannen"}</h2>
            <a className={"button"} href={"/nl?event=engagement#contact"}>
              {"Aanvragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
