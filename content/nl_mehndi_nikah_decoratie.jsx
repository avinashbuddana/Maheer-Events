import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_nl_mehndi_nikah_decoratie() {
  const locale = "nl",
    event = "mehndi";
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
            <span>{"Henna-avond & ceremonie"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Nederland & Duitsland"}</p>
              <h1>{"Decoratie voor henna-avond & ceremonie"}</h1>
              <p>
                {
                  "Van kleurrijke henna-avonden tot een ingetogen huwelijksceremonie: we eren tradities en geven ruimte aan persoonlijke smaak, met bloemenpodia, fijne bloemslingers, zitplekken en sfeervolle lantaarns."
                }
              </p>
              <a className={"button"} href={"/nl?event=mehndi#contact"}>
                {"Aanvragen →"}
              </a>
            </div>
            <figure className={"detail-photo"}>
              <img
                src={"/photos/henna-ceremony-stage.jpeg"}
                alt={"Podium voor henna-avond en ceremonie met gouden stoelen, bloemen en een boogvormige achtergrond"}
                fetchPriority={"high"}
              />
              <figcaption>{"Podium voor henna-avond en ceremonie"}</figcaption>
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
                  "Deel de tradities, kleuren en ceremonievorm die belangrijk zijn voor jullie familie. We bespreken het podium, fotohoekjes, bloemen en de manier waarop gasten de momenten beleven."
                }
              </p>
              <a className={"textlink"} href={"/nl/3d-event-designstudio?event=mehndi#studio"}>
                {"Ontdek de virtuele designstudio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Podium & schommel"}</li>
                <li>{"Bloemslingers & bloemen"}</li>
                <li>{"Lantaarns & zitplaatsen"}</li>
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
                {"Kan het ontwerp aansluiten bij onze eigen tradities?"}
              </summary>
              <p>
                {
                  "Ja. We luisteren eerst naar de wensen van de familie en de vereisten van de ceremonie."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Kunnen de henna-avond en ceremonie verschillende kleurenpaletten hebben?"}
              </summary>
              <p>
                {
                  "Ja. Elk evenement kan een eigen uitstraling krijgen, eventueel met terugkerende designelementen."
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
            <a className={"button"} href={"/nl?event=mehndi#contact"}>
              {"Aanvragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
