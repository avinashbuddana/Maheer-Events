import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import Studio from "../components/Studio.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_nl_home() {
  const locale = "nl",
    event = null;
  return (
    <>
      <a className={"skip"} href={"#main"}>
        {"Direct naar inhoud"}
      </a>
      <Header locale={locale} event={event} />
      <main id={"main"}>
        {"\n"}
        <section className={"hero hero-editorial"}>
          <figure className={"hero-media"}>
            <picture>
              <source
                media={"(max-width:600px)"}
                srcSet={"/img/hero-mobile.webp"}
              />
              <source srcSet={"/img/hero-editorial.webp"} type={"image/webp"} />
              <img
                className={"hero-photo"}
                src={"/img/hero-editorial.jpg"}
                alt={
                  "Concept van een bruiloftstafel bij kaarslicht met ivoorkleurige en bordeauxrode bloemen in een historisch landhuis"
                }
                fetchPriority={"high"}
                width={"1672"}
                height={"941"}
              />
            </picture>
            <figcaption>{"Floraal conceptbeeld"}</figcaption>
          </figure>
          <div className={"hero-depth"} aria-hidden={"true"}>
            <div className={"hero-petal-layer hero-petal-one"}>
              <img src={"/r/petal1.webp"} alt={""} />
            </div>
            <div className={"hero-petal-layer hero-petal-two"}>
              <img src={"/r/petal2.webp"} alt={""} />
            </div>
            <div className={"hero-petal-layer hero-petal-three"}>
              <img src={"/r/petal0.webp"} alt={""} />
            </div>
          </div>
          <div className={"hero-scrim"}></div>
          <div className={"hero-copy"}>
            <div className={"hero-inner"}>
              <p className={"eyebrow"}>
                {"Bloemendesign & bijzondere vieringen"}
              </p>
              <h1>
                {"Eventstyling"}
                <br />
                <em>{"met gevoel."}</em>
              </h1>
              <p className={"hero-desc"}>
                {
                  "Bruiloftsbloemen, bloeminstallaties en persoonlijke vieringen in Nederland en Duitsland."
                }
              </p>
              <div className={"hero-actions"}>
                <a className={"button"} href={"#contact"}>
                  {"Plan jouw evenement "}
                  <span aria-hidden={"true"}>{"→"}</span>
                </a>
                <a className={"textlink"} href={"#events"}>
                  {"Ontdek de styling "}
                  <span aria-hidden={"true"}>{"↓"}</span>
                </a>
              </div>
            </div>
            <div className={"hero-base"}>
              <span>{"Nederland & Duitsland"}</span>
              <a href={"#atelier"}>
                {"Ontdek het 3D-atelier "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <button
                type={"button"}
                className={"motion-toggle"}
                id={"motionToggle"}
                aria-pressed={"false"}
              >
                <span className={"motion-symbol"} aria-hidden={"true"}>
                  {"Ⅱ"}
                </span>{" "}
                <span id={"motionLabel"}>{"Animatie pauzeren"}</span>
              </button>
            </div>
          </div>
        </section>
        {"\n"}
        <div className={"experience-line"}>
          <a href={"/nl/bruiloft-decoratie-bloemen"}>{"Bruiloften"}</a>
          <a href={"/nl/verloving-decoratie"}>{"Verlovingen"}</a>
          <a href={"/nl/mehndi-nikah-decoratie"}>{"Mehndi & Nikah"}</a>
          <a href={"/nl/bedrijfsevent-decoratie"}>{"Bedrijfsevents"}</a>
        </div>
        {"\n"}
        <section className={"section shell"} id={"events"}>
          <div className={"section-head"}>
            <div>
              <p className={"eyebrow"}>{"Vieringen"}</p>
              <h2>
                {"Een viering zo "}
                <em>{"uniek"}</em>
                {" als jij."}
              </h2>
            </div>
            <p>
              {
                "Van het eerste welkom tot de laatste kaars: we creëren een doordacht ontwerp voor iedere gelegenheid."
              }
            </p>
          </div>
          <div className={"services"}>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/nl/bruiloft-decoratie-bloemen"}
                aria-label={"Ontdek de styling – Bruiloften"}
              >
                <img
                  src={"/photos/wedding-3d.jpg"}
                  alt={"Bruiloften"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/nl/bruiloft-decoratie-bloemen"}>{"Bruiloften"}</a>
                </h3>
                <p>
                  {"Ceremoniebogen, elegante dinertafels en prachtige bloemen."}
                </p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/nl/bruiloft-decoratie-bloemen"}
                  >
                    {"Ontdek de styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"wedding"}>
                    {"Plan deze viering"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/nl/verloving-decoratie"}
                aria-label={"Ontdek de styling – Verlovingen"}
              >
                <img
                  src={"/photos/engagement-3d.jpg"}
                  alt={"Verlovingen"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/nl/verloving-decoratie"}>{"Verlovingen"}</a>
                </h3>
                <p>{"Intieme settings voor een onvergetelijke vraag."}</p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/nl/verloving-decoratie"}>
                    {"Ontdek de styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"engagement"}>
                    {"Plan deze viering"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/nl/verjaardag-decoratie"}
                aria-label={"Ontdek de styling – Verjaardagen"}
              >
                <img
                  src={"/photos/birthday-3d.jpg"}
                  alt={"Verjaardagen"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/nl/verjaardag-decoratie"}>{"Verjaardagen"}</a>
                </h3>
                <p>
                  {
                    "Bijzondere verjaardagen met een verfijnde, persoonlijke touch."
                  }
                </p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/nl/verjaardag-decoratie"}>
                    {"Ontdek de styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"birthday"}>
                    {"Plan deze viering"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image"}
                href={"/nl/mehndi-nikah-decoratie"}
                aria-label={"Ontdek de styling – Mehndi & Nikah"}
              >
                <img
                  src={"/photos/mehndi.jpg"}
                  alt={"Mehndi & Nikah"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/nl/mehndi-nikah-decoratie"}>{"Mehndi & Nikah"}</a>
                </h3>
                <p>{"Traditie, rijke kleuren en bloemcomposities."}</p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/nl/mehndi-nikah-decoratie"}>
                    {"Ontdek de styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"mehndi"}>
                    {"Plan deze viering"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/nl/baby-bridalshower-decoratie"}
                aria-label={"Ontdek de styling – Baby- & bridalshowers"}
              >
                <img
                  src={"/photos/shower-3d.jpg"}
                  alt={"Baby- & bridalshowers"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/nl/baby-bridalshower-decoratie"}>
                    {"Baby- & bridalshowers"}
                  </a>
                </h3>
                <p>
                  {"Zachte kleuren en doordachte details voor een nieuw begin."}
                </p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/nl/baby-bridalshower-decoratie"}
                  >
                    {"Ontdek de styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"shower"}>
                    {"Plan deze viering"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image"}
                href={"/nl/bedrijfsevent-decoratie"}
                aria-label={"Ontdek de styling – Bedrijfsevents"}
              >
                <img
                  src={"/photos/corporate-3d.jpg"}
                  alt={"Bedrijfsevents"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/nl/bedrijfsevent-decoratie"}>{"Bedrijfsevents"}</a>
                </h3>
                <p>
                  {
                    "Onderscheidende styling voor lanceringen, diners en bijeenkomsten."
                  }
                </p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/nl/bedrijfsevent-decoratie"}
                  >
                    {"Ontdek de styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"corporate"}>
                    {"Plan deze viering"}
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
        {"\n"}
        <section className={"bloom-section"} id={"atelier"}>
          <div className={"shell bloom-layout"}>
            <div className={"bloom-copy"}>
              <p className={"eyebrow"}>{"Het bloemenatelier"}</p>
              <h2>
                {"Elke bloem, "}
                <em>{"een expressie."}</em>
              </h2>
              <p>
                {
                  "Zie een sculpturale roos in drie dimensies opengaan. Ontdek de vorm en bedenk daarna je eigen bloemcompositie in onze virtuele decorstudio."
                }
              </p>
              <a className={"button"} href={"#studio"}>
                {"Ontwerp jouw event "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
            </div>
            <div className={"bloom-art"} id={"bloomArt"}>
              <div className={"bloom-stage"}>
                <div className={"bloom-backdrop"} aria-hidden={"true"}>
                  <span></span>
                  <span></span>
                </div>
                <img
                  id={"bloomStill"}
                  src={"/r/ivory_rose.webp"}
                  loading={"lazy"}
                  alt={"Bloemensculptuurstudie"}
                />
                <canvas
                  id={"bloomCanvas"}
                  tabIndex={"0"}
                  aria-label={
                    "Interactieve 3D-bloemensculptuur – Sleep om te verkennen · draai met pijltjestoetsen"
                  }
                  hidden={true}
                ></canvas>
                <div
                  className={"bloom-status"}
                  id={"bloomStatus"}
                  role={"status"}
                >
                  {"3D-sculptuur laden…"}
                </div>
                <span className={"bloom-art-caption"} id={"bloomCaption"}>
                  {"Bloemensculptuurstudie"}
                </span>
              </div>
              <div
                className={"bloom-controls"}
                id={"bloomControls"}
                hidden={true}
              >
                <div className={"bloom-range"}>
                  <label htmlFor={"bloomRange"}>
                    {"Ontwikkeling van de bloei"}
                  </label>
                  <input
                    id={"bloomRange"}
                    type={"range"}
                    min={"0"}
                    max={"100"}
                    defaultValue={"100"}
                    aria-label={"Ontwikkeling van de bloei"}
                  />
                </div>
                <div className={"bloom-buttons"}>
                  <button
                    id={"bloomLeft"}
                    type={"button"}
                    title={"Draai naar links"}
                    aria-label={"Draai naar links"}
                  >
                    {"←"}
                  </button>
                  <button
                    id={"bloomRight"}
                    type={"button"}
                    title={"Draai naar rechts"}
                    aria-label={"Draai naar rechts"}
                  >
                    {"→"}
                  </button>
                  <button
                    id={"bloomReplay"}
                    type={"button"}
                    className={"bloom-replay"}
                    aria-label={"Bloei opnieuw afspelen"}
                  >
                    {"⟳ "}
                    <span>{"Bloei opnieuw afspelen"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        {"\n"}
        <Studio locale={locale} />
        <section className={"section shell"} id={"gallery"}>
          <div className={"section-head"}>
            <div>
              <p className={"eyebrow"}>{"Inspiratie"}</p>
              <h2>
                {"Details om te "}
                <em>{"onthouden."}</em>
              </h2>
            </div>
            <p>
              {
                "Achtergronden, rozen, kroonluchters en handgemaakte details als inspiratie voor jouw eigen viering."
              }
            </p>
          </div>
          <div className={"gallery-grid"}>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/neon.jpg"}
              data-caption={"Boog met neontekst"}
              aria-label={"Bekijk afbeelding – Boog met neontekst"}
            >
              <img
                src={"/photos/neon.jpg"}
                alt={"Boog met neontekst"}
                loading={"lazy"}
              />
              <span>
                {"Boog met neontekst "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/mehndi-detail.jpg"}
              data-caption={"Mehndi-slingers"}
              aria-label={"Bekijk afbeelding – Mehndi-slingers"}
            >
              <img
                src={"/photos/mehndi-detail.jpg"}
                alt={"Mehndi-slingers"}
                loading={"lazy"}
              />
              <span>
                {"Mehndi-slingers "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/bloom.jpg"}
              data-caption={"Rozen in bloei"}
              aria-label={"Bekijk afbeelding – Rozen in bloei"}
            >
              <img
                src={"/photos/bloom.jpg"}
                alt={"Rozen in bloei"}
                loading={"lazy"}
              />
              <span>
                {"Rozen in bloei "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/chandelier.jpg"}
              data-caption={"Kristallen kroonluchter"}
              aria-label={"Bekijk afbeelding – Kristallen kroonluchter"}
            >
              <img
                src={"/photos/chandelier.jpg"}
                alt={"Kristallen kroonluchter"}
                loading={"lazy"}
              />
              <span>
                {"Kristallen kroonluchter "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
          </div>
          <p className={"gallery-note"}>
            {"Inspiratiefoto’s, deels met toegevoegde lichteffecten; het ontwerp voor jullie feest wordt persoonlijk gemaakt."}
          </p>
        </section>
        {"\n"}
        <section className={"about-section"} id={"about"}>
          <div className={"shell about-grid"}>
            <figure className={"founder"}>
              <img
                src={"/img/edit-seated-maroon.jpg"}
                alt={"Maheer Events founder"}
                loading={"lazy"}
              />
            </figure>
            <div className={"about-copy"}>
              <p className={"eyebrow"}>{"Ontmoet de oprichter"}</p>
              <h2>
                {"Oog voor detail. "}
                <em>{"Hart voor vieringen."}</em>
              </h2>
              <p>
                {
                  "Maheer Events gelooft dat een viering onmiskenbaar bij jou moet passen. Geïnspireerd door familiefeesten, reizen, bloemen en de ingetogen schoonheid van Europese locaties, geeft onze oprichter elk ontwerp een persoonlijke touch."
                }
              </p>
              <a href={"#contact"} className={"textlink"}>
                {"Laten we kennismaken →"}
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"section shell process"}>
          <div className={"section-head"}>
            <h2>{"Van eerste idee tot laatste detail."}</h2>
            <p>
              {
                "Een persoonlijk en zorgvuldig proces voor een zorgeloze viering."
              }
            </p>
          </div>
          <ol className={"steps"}>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Kennismaken"}</h3>
              <p>{"Deel je wensen, datum en locatie."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Ontwerpen"}</h3>
              <p>{"We maken jouw moodboard en voorstel."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Verfijnen"}</h3>
              <p>{"Samen bevestigen we de details."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Vieren"}</h3>
              <p>{"Wij stylen de ruimte; jij geniet van het moment."}</p>
            </li>
          </ol>
        </section>
        {"\n"}
        <HomeFAQ locale={locale} />
        <section id={"contact"} className={"contact-section"}>
          <div className={"shell contact-grid"}>
            <div>
              <p className={"eyebrow"}>{"Aanvragen"}</p>
              <h2>
                {"Laten we iets "}
                <em>{"moois"}</em>
                {" creëren."}
              </h2>
              <p>
                {
                  "Vertel ons over je datum, locatie en wensen. Samen ontdekken we hoe we die tot leven brengen."
                }
              </p>
              <a
                className={"contact-ig"}
                href={"https://instagram.com/maheer.events"}
                target={"_blank"}
                rel={"noopener"}
              >
                {"@maheer.events →"}
              </a>
              <p className={"region"}>{"Nederland & Duitsland"}</p>
              <div className={"contact-direct"}>
                <a href={"tel:+491631759541"}>{"+49 163 1759541"}</a>
                <a href={"mailto:info@maheerevents.com"}>
                  {"info@maheerevents.com"}
                </a>
              </div>
            </div>
            <ContactForm locale={locale} />
          </div>
        </section>
        {"\n"}
      </main>
      <Footer locale={locale} />
      <dialog id={"eventDialog"}>
        <div className={"dialog-inner"}>
          <button className={"close"} data-close={""} aria-label={"Sluiten"}>
            {"×"}
          </button>
          <div id={"eventContent"}></div>
        </div>
      </dialog>
      <dialog id={"imageDialog"}>
        <button className={"close"} data-close={""} aria-label={"Sluiten"}>
          {"×"}
        </button>
        <img id={"lightboxImage"} alt={""} />
        <p id={"lightboxCaption"}></p>
      </dialog>
    </>
  );
}
