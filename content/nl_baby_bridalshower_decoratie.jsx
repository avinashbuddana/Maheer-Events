import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_nl_baby_bridalshower_decoratie() {
  const locale = "nl",
    event = "shower";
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
            <span>{"Baby- & bridalshowers"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Nederland & Duitsland"}</p>
              <h1>{"Babyshower & bridal shower decoratie"}</h1>
              <p>
                {
                  "Vier een nieuw hoofdstuk met bloemen, zorgvuldig gekozen details en een gastvrije tafelsetting. We ontwerpen zachte of expressieve kleurenpaletten die passen bij de hoofdpersoon en locatie."
                }
              </p>
              <a className={"button"} href={"/nl?event=shower#contact"}>
                {"Aanvragen →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/baby-shower.webp"}
                alt={"Babyshower met pastelballonnen, bloemen en een bank"}
                fetchPriority={"high"}
              />
              <figcaption>{"Babyshower decoratie"}</figcaption>
            </figure>
          </section>
        </div>
        {"\n"}
        <section className={"shell shower-gallery"}>
          <figure>
            <img src={"/photos/bridal-shower.webp"} alt={"Bridal shower met roze bloemen en verlichte achtergrond"} loading={"lazy"} />
            <figcaption>{"Bridal shower decoratie"}</figcaption>
          </figure>
        </section>
        <section className={"detail-intro"}>
          <div className={"shell detail-intro-grid"}>
            <div>
              <h2>{"Wat we stylen"}</h2>
              <p style={{ marginTop: "20px" }}>
                {
                  "Deel je ideeën voor de ontvangst, desserttafel, bloemenachtergrond en ontmoetingsplekken. Samen kiezen we blikvangers die de viering versterken zonder de ruimte te vullen."
                }
              </p>
              <a className={"textlink"} href={"/nl/3d-event-designstudio?event=shower#studio"}>
                {"Ontdek de virtuele designstudio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Bloemenachtergrond"}</li>
                <li>{"Dessertstyling"}</li>
                <li>{"Welkomstdecoratie"}</li>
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
              <summary>{"Kan ik neutrale of pastelkleuren aanvragen?"}</summary>
              <p>
                {
                  "Ja. Deel je gewenste kleuren en sfeer, dan kunnen we een passend concept uitwerken."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Past de styling ook bij een klein feest thuis?"}
              </summary>
              <p>
                {
                  "Ja. We bespreken de beschikbare ruimte en kunnen passende details voorstellen."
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
              <a href={"/nl/henna-avond-ceremonie-decoratie"}>
                {"Henna-avond & ceremonie "}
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
            <a className={"button"} href={"/nl?event=shower#contact"}>
              {"Aanvragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
