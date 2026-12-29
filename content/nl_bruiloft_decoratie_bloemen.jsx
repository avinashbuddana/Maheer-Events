import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_nl_bruiloft_decoratie_bloemen() {
  const locale = "nl",
    event = "wedding";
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
            <span>{"Bruiloften"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"Nederland & Duitsland"}</p>
              <h1>{"Bruiloft decoratie & bloemenstyling"}</h1>
              <p>
                {
                  "Bruiloftsstyling hoort bij jullie verhaal, niet bij een standaard decoratiepakket. We brengen ceremonie, diner en receptie samen met bloemen, licht en verschillende texturen."
                }
              </p>
              <a className={"button"} href={"/nl?event=wedding#contact"}>
                {"Aanvragen →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/wedding-floral-styling.webp"}
                alt={"Bruiloftspodium met bloemenboog en gouden zitmeubels"}
                fetchPriority={"high"}
              />
              <figcaption>{"Bruiloftsdecoratie"}</figcaption>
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
                  "Begin met de gewenste sfeer: een tuinceremonie, een historische locatie of een intiem diner. We bekijken de ruimte, seizoensbloemen, tafelverhoudingen en praktische opbouwmogelijkheden voordat we een concept voorstellen."
                }
              </p>
              <a className={"textlink"} href={"/nl/3d-event-designstudio?event=wedding#studio"}>
                {"Ontdek de virtuele designstudio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Ceremoniestyling"}</li>
                <li>{"Receptie & tafels"}</li>
                <li>{"Bloeminstallaties"}</li>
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
                {"Kunnen jullie de ceremonie én de receptie stylen?"}
              </summary>
              <p>
                {
                  "Ja, het concept kan beide ruimtes verbinden met kleuren, materialen en terugkerende bloemdetails. De uiteindelijke omvang hangt af van de locatie."
                }
              </p>
            </details>
            <details>
              <summary>
                {
                  "Wanneer kunnen we het beste informeren naar bruiloftsbloemen?"
                }
              </summary>
              <p>
                {
                  "Deel jullie datum en locatie zo vroeg mogelijk. Dan kunnen we beschikbaarheid en een realistisch opbouwplan bespreken."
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
            <a className={"button"} href={"/nl?event=wedding#contact"}>
              {"Aanvragen →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
