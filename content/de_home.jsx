import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import Studio from "../components/Studio.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_de_home() {
  const locale = "de",
    event = null;
  return (
    <>
      <a className={"skip"} href={"#main"}>
        {"Zum Inhalt springen"}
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
                  "Konzept einer Hochzeitstafel bei Kerzenlicht mit elfenbeinfarbenen und bordeauxroten Blumen in einem historischen Herrenhaus"
                }
                fetchPriority={"high"}
                width={"1672"}
                height={"941"}
              />
            </picture>
            <figcaption>{"Florales Konzeptbild"}</figcaption>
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
              <p className={"eyebrow"}>{"Blumendesign & besondere Anlässe"}</p>
              <h1>
                {"Eventstyling"}
                <br />
                <em>{"mit Gefühl."}</em>
              </h1>
              <p className={"hero-desc"}>
                {
                  "Hochzeitsfloristik, Blumeninstallationen und persönliche Feiern in den Niederlanden und Deutschland."
                }
              </p>
              <div className={"hero-actions"}>
                <a className={"button"} href={"#contact"}>
                  {"Euer Event planen "}
                  <span aria-hidden={"true"}>{"→"}</span>
                </a>
                <a className={"textlink"} href={"#events"}>
                  {"Styling entdecken "}
                  <span aria-hidden={"true"}>{"↓"}</span>
                </a>
              </div>
            </div>
            <div className={"hero-base"}>
              <span>{"Niederlande & Deutschland"}</span>
              <a href={"#studio"}>
                {"3D-Atelier entdecken "}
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
                <span id={"motionLabel"}>{"Animation pausieren"}</span>
              </button>
            </div>
          </div>
        </section>
        {"\n"}
        <div className={"experience-line"}>
          <a href={"/de/hochzeitsfloristik-dekoration"}>{"Hochzeiten"}</a>
          <a href={"/de/verlobungsdekoration"}>{"Verlobungen"}</a>
          <a href={"/de/henna-abend-trauung-dekoration"}>{"Henna-Abend & Trauung"}</a>
          <a href={"/de/firmenevent-dekoration"}>{"Firmenevents"}</a>
        </div>
        {"\n"}
        <section className={"section shell"} id={"events"}>
          <div className={"section-head"}>
            <div>
              <p className={"eyebrow"}>{"Anlässe"}</p>
              <h2>
                {"Eine Feier so "}
                <em>{"einzigartig"}</em>
                {" wie ihr."}
              </h2>
            </div>
            <p>
              {
                "Vom ersten Willkommen bis zur letzten Kerze gestalten wir jeden Anlass mit einem durchdachten Konzept."
              }
            </p>
          </div>
          <div className={"services"}>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/de/hochzeitsfloristik-dekoration"}
                aria-label={"Styling entdecken – Hochzeiten"}
              >
                <img
                  src={"/photos/maheer-wedding.webp"}
                  alt={"Hochzeiten"}
                  loading={"lazy"}
                />
                <span className={"photo-tagline"}>
                  <strong>{"Eure Liebesgeschichte in voller Blüte"}</strong>
                  <small>{"3D-Designkonzept von Maheer Events"}</small>
                </span>
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/de/hochzeitsfloristik-dekoration"}>
                    {"Hochzeiten"}
                  </a>
                </h3>
                <p>
                  {"Traubögen, elegante Festtafeln und atemberaubende Blumen."}
                </p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/de/hochzeitsfloristik-dekoration"}
                  >
                    {"Styling entdecken "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"wedding"}>
                    {"Diese Feier planen"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/de/verlobungsdekoration"}
                aria-label={"Styling entdecken – Verlobungen"}
              >
                <img
                  src={"/photos/engagement-proposal.jpeg"}
                  alt={"Verlobungen"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/de/verlobungsdekoration"}>{"Verlobungen"}</a>
                </h3>
                <p>{"Intime Kulissen für die wichtigste Frage."}</p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/de/verlobungsdekoration"}>
                    {"Styling entdecken "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"engagement"}>
                    {"Diese Feier planen"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/de/geburtstagsdekoration"}
                aria-label={"Styling entdecken – Geburtstage"}
              >
                <img
                  src={"/photos/birthday-styling.webp"}
                  alt={"Geburtstage"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/de/geburtstagsdekoration"}>{"Geburtstage"}</a>
                </h3>
                <p>
                  {
                    "Besondere Geburtstage mit einer eleganten, persönlichen Note."
                  }
                </p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/de/geburtstagsdekoration"}>
                    {"Styling entdecken "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"birthday"}>
                    {"Diese Feier planen"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image"}
                href={"/de/henna-abend-trauung-dekoration"}
                aria-label={"Styling entdecken – Henna-Abend & Trauung"}
              >
                <img
                  src={"/photos/henna-ceremony-stage.jpeg"}
                  alt={"Henna-Abend & Trauung"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/de/henna-abend-trauung-dekoration"}>{"Henna-Abend & Trauung"}</a>
                </h3>
                <p>{"Tradition, reiche Farben und Blumenkompositionen."}</p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/de/henna-abend-trauung-dekoration"}
                  >
                    {"Styling entdecken "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"mehndi"}>
                    {"Diese Feier planen"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/de/baby-bridal-shower-dekoration"}
                aria-label={"Styling entdecken – Baby- & Bridal-Shower"}
              >
                <img
                  src={"/photos/baby-shower.webp"}
                  alt={"Baby- & Bridal-Shower"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/de/baby-bridal-shower-dekoration"}>
                    {"Baby- & Bridal-Shower"}
                  </a>
                </h3>
                <p>
                  {"Sanfte Farben und liebevolle Details für einen Neuanfang."}
                </p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/de/baby-bridal-shower-dekoration"}
                  >
                    {"Styling entdecken "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"shower"}>
                    {"Diese Feier planen"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image"}
                href={"/de/firmenevent-dekoration"}
                aria-label={"Styling entdecken – Firmenevents"}
              >
                <img
                  src={"/photos/brand-event-styling.webp"}
                  alt={"Firmenevents"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/de/firmenevent-dekoration"}>{"Firmenevents"}</a>
                </h3>
                <p>
                  {"Unverwechselbares Styling für Launches, Dinner und Events."}
                </p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/de/firmenevent-dekoration"}>
                    {"Styling entdecken "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"corporate"}>
                    {"Diese Feier planen"}
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
        {"\n"}

        {"\n"}
        <Studio locale={locale} />
        <section className={"section shell"} id={"gallery"}>
          <div className={"section-head"}>
            <div>
              <p className={"eyebrow"}>{"Inspiration"}</p>
              <h2>
                {"Details, die in "}
                <em>{"Erinnerung"}</em>
                {" bleiben."}
              </h2>
            </div>
            <p>
              {
                "Kulissen, Rosen, Kronleuchter und handgefertigte Details als Inspiration für eure eigene Feier."
              }
            </p>
          </div>
          <div className={"gallery-grid"}>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/neon.jpg"}
              data-caption={"Bogen mit Neonschrift"}
              aria-label={"Bild ansehen – Bogen mit Neonschrift"}
            >
              <img
                src={"/photos/neon.jpg"}
                alt={"Bogen mit Neonschrift"}
                loading={"lazy"}
              />
              <span>
                {"Bogen mit Neonschrift "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/henna-garlands.jpg"}
              data-caption={"Blumengirlanden"}
              aria-label={"Bild ansehen – Blumengirlanden"}
            >
              <img
                src={"/photos/henna-garlands.jpg"}
                alt={"Blumengirlanden"}
                loading={"lazy"}
              />
              <span>
                {"Blumengirlanden "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/bloom.jpg"}
              data-caption={"Rosenblüten"}
              aria-label={"Bild ansehen – Rosenblüten"}
            >
              <img
                src={"/photos/bloom.jpg"}
                alt={"Rosenblüten"}
                loading={"lazy"}
              />
              <span>
                {"Rosenblüten "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/chandelier.jpg"}
              data-caption={"Kristallleuchter"}
              aria-label={"Bild ansehen – Kristallleuchter"}
            >
              <img
                src={"/photos/chandelier.jpg"}
                alt={"Kristallleuchter"}
                loading={"lazy"}
              />
              <span>
                {"Kristallleuchter "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
          </div>
          <p className={"gallery-note"}>
            {
              "Inspirationsfotos, teils mit ergänzten Lichteffekten; das Design für eure Feier entsteht individuell."
            }
          </p>
        </section>
        {"\n"}
        <section className={"about-section"} id={"about"}>
          <div className={"shell about-grid"}>
            <figure className={"founder"}>
              <img
                src={"/img/founder-portrait.webp"}
                alt={"Maheer Events founder"}
                loading={"lazy"}
              />
            </figure>
            <div className={"about-copy"}>
              <p className={"eyebrow"}>{"Die Gründerin kennenlernen"}</p>
              <h2>
                {"Ein Auge fürs Detail. "}
                <em>{"Ein Herz für Feiern."}</em>
              </h2>
              <p>
                {
                  "Maheer Events glaubt, dass eine Feier unverkennbar zu euch passen sollte. Inspiriert von Familienfesten, Reisen, Blumen und der leisen Schönheit europäischer Orte gestaltet unsere Gründerin jedes Konzept persönlich."
                }
              </p>
              <a href={"#contact"} className={"textlink"}>
                {"Lasst uns kennenlernen →"}
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"section shell process"}>
          <div className={"section-head"}>
            <h2>{"Von der ersten Idee bis zum letzten Detail."}</h2>
            <p>
              {
                "Ein persönlicher, durchdachter Ablauf für eine entspannte Feier."
              }
            </p>
          </div>
          <ol className={"steps"}>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Kennenlernen"}</h3>
              <p>{"Teilt eure Vision, Datum und Location."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Entwerfen"}</h3>
              <p>{"Wir erstellen Moodboard und Angebot."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Verfeinern"}</h3>
              <p>{"Gemeinsam stimmen wir die Details ab."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Feiern"}</h3>
              <p>{"Wir gestalten den Raum; ihr genießt den Moment."}</p>
            </li>
          </ol>
        </section>
        {"\n"}
        <HomeFAQ locale={locale} />
        <section id={"contact"} className={"contact-section"}>
          <div className={"shell contact-grid"}>
            <div>
              <p className={"eyebrow"}>{"Anfragen"}</p>
              <h2>
                {"Lasst uns etwas "}
                <em>{"Schönes"}</em>
                {" erschaffen."}
              </h2>
              <p>
                {
                  "Erzählt uns von Datum, Location und Vision. Gemeinsam finden wir heraus, wie wir sie verwirklichen."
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
              <p className={"region"}>{"Niederlande & Deutschland"}</p>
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
          <button className={"close"} data-close={""} aria-label={"Schließen"}>
            {"×"}
          </button>
          <div id={"eventContent"}></div>
        </div>
      </dialog>
      <dialog id={"imageDialog"}>
        <button className={"close"} data-close={""} aria-label={"Schließen"}>
          {"×"}
        </button>
        <img id={"lightboxImage"} alt={""} />
        <p id={"lightboxCaption"}></p>
      </dialog>
    </>
  );
}
