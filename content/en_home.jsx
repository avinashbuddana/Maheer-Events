import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import Studio from "../components/Studio.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_en_home() {
  const locale = "en",
    event = null;
  return (
    <>
      <a className={"skip"} href={"#main"}>
        {"Skip to content"}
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
                  "Concept of a candlelit wedding table with ivory and burgundy flowers in a historic stone manor"
                }
                fetchPriority={"high"}
                width={"1672"}
                height={"941"}
              />
            </picture>
            <figcaption>{"Floral concept visual"}</figcaption>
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
                {"Floral design & bespoke celebrations"}
              </p>
              <h1>
                {"Event styling"}
                <br />
                <em>{"with feeling."}</em>
              </h1>
              <p className={"hero-desc"}>
                {
                  "Wedding flowers, floral installations and beautifully personal celebrations in the Netherlands and Germany."
                }
              </p>
              <div className={"hero-actions"}>
                <a className={"button"} href={"#contact"}>
                  {"Let’s plan your event "}
                  <span aria-hidden={"true"}>{"→"}</span>
                </a>
                <a className={"textlink"} href={"#events"}>
                  {"Discover styling "}
                  <span aria-hidden={"true"}>{"↓"}</span>
                </a>
              </div>
            </div>
            <div className={"hero-base"}>
              <span>{"The Netherlands & Germany"}</span>
              <a href={"#studio"}>
                {"Explore the 3D atelier "}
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
                <span id={"motionLabel"}>{"Pause motion"}</span>
              </button>
            </div>
          </div>
        </section>
        {"\n"}
        <div className={"experience-line"}>
          <a href={"/en/wedding-floral-design"}>{"Weddings"}</a>
          <a href={"/en/engagement-decoration"}>{"Engagements"}</a>
          <a href={"/en/henna-night-ceremony-decoration"}>{"Henna night & ceremony"}</a>
          <a href={"/en/corporate-event-styling"}>{"Brand events"}</a>
        </div>
        {"\n"}
        <section className={"section shell"} id={"events"}>
          <div className={"section-head"}>
            <div>
              <p className={"eyebrow"}>{"Celebrations"}</p>
              <h2>
                {"A celebration as "}
                <em>{"unique"}</em>
                {" as you."}
              </h2>
            </div>
            <p>
              {
                "From the first welcome to the final candle, we bring a considered design to every kind of occasion."
              }
            </p>
          </div>
          <div className={"services"}>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/en/wedding-floral-design"}
                aria-label={"Discover styling – Weddings"}
              >
                <img
                  src={"/photos/maheer-wedding.webp"}
                  alt={"Weddings"}
                  loading={"lazy"}
                />
                <span className={"photo-tagline"}>
                  <strong>{"Your love story, in full bloom"}</strong>
                  <small>{"3D design concept by Maheer Events"}</small>
                </span>
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/en/wedding-floral-design"}>{"Weddings"}</a>
                </h3>
                <p>
                  {
                    "Ceremony arches, elegant reception tables and breathtaking florals."
                  }
                </p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/en/wedding-floral-design"}>
                    {"Discover styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"wedding"}>
                    {"Plan this celebration"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/en/engagement-decoration"}
                aria-label={"Discover styling – Engagements"}
              >
                <img
                  src={"/photos/engagement-proposal.jpeg"}
                  alt={"Engagements"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/en/engagement-decoration"}>{"Engagements"}</a>
                </h3>
                <p>{"Intimate settings for a once-in-a-lifetime question."}</p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/en/engagement-decoration"}>
                    {"Discover styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"engagement"}>
                    {"Plan this celebration"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/en/birthday-event-styling"}
                aria-label={"Discover styling – Birthdays"}
              >
                <img
                  src={"/photos/birthday-styling.webp"}
                  alt={"Birthdays"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/en/birthday-event-styling"}>{"Birthdays"}</a>
                </h3>
                <p>
                  {"Milestone celebrations with a refined, personal touch."}
                </p>
                <div className={"service-links"}>
                  <a className={"textlink"} href={"/en/birthday-event-styling"}>
                    {"Discover styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"birthday"}>
                    {"Plan this celebration"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image"}
                href={"/en/henna-night-ceremony-decoration"}
                aria-label={"Discover styling – Henna night & ceremony"}
              >
                <img
                  src={"/photos/henna-ceremony-stage.jpeg"}
                  alt={"Henna night & ceremony"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/en/henna-night-ceremony-decoration"}>{"Henna night & ceremony"}</a>
                </h3>
                <p>{"Tradition, rich colour and floral compositions."}</p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/en/henna-night-ceremony-decoration"}
                  >
                    {"Discover styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"mehndi"}>
                    {"Plan this celebration"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image "}
                href={"/en/baby-bridal-shower-styling"}
                aria-label={"Discover styling – Baby & bridal showers"}
              >
                <img
                  src={"/photos/baby-shower.webp"}
                  alt={"Baby & bridal showers"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/en/baby-bridal-shower-styling"}>
                    {"Baby & bridal showers"}
                  </a>
                </h3>
                <p>
                  {"Soft palettes and thoughtful details for new beginnings."}
                </p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/en/baby-bridal-shower-styling"}
                  >
                    {"Discover styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"shower"}>
                    {"Plan this celebration"}
                  </button>
                </div>
              </div>
            </article>
            <article className={"service"}>
              <a
                className={"service-image"}
                href={"/en/corporate-event-styling"}
                aria-label={"Discover styling – Brand events"}
              >
                <img
                  src={"/photos/brand-event-styling.webp"}
                  alt={"Brand events"}
                  loading={"lazy"}
                />
              </a>
              <div className={"service-copy"}>
                <h3>
                  <a href={"/en/corporate-event-styling"}>{"Brand events"}</a>
                </h3>
                <p>
                  {"Distinctive styling for launches, dinners and gatherings."}
                </p>
                <div className={"service-links"}>
                  <a
                    className={"textlink"}
                    href={"/en/corporate-event-styling"}
                  >
                    {"Discover styling "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                  <button className={"small-link"} data-event={"corporate"}>
                    {"Plan this celebration"}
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
                {"Details worth "}
                <em>{"remembering."}</em>
              </h2>
            </div>
            <p>
              {
                "Backdrops, roses, chandeliers and handmade details to inspire your own celebration."
              }
            </p>
          </div>
          <div className={"gallery-grid"}>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/neon.jpg"}
              data-caption={"Neon arch"}
              aria-label={"View image – Neon arch"}
            >
              <img
                src={"/photos/neon.jpg"}
                alt={"Neon arch"}
                loading={"lazy"}
              />
              <span>
                {"Neon arch "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/henna-garlands.jpg"}
              data-caption={"Floral garlands"}
              aria-label={"View image – Floral garlands"}
            >
              <img
                src={"/photos/henna-garlands.jpg"}
                alt={"Floral garlands"}
                loading={"lazy"}
              />
              <span>
                {"Floral garlands "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/bloom.jpg"}
              data-caption={"Roses in bloom"}
              aria-label={"View image – Roses in bloom"}
            >
              <img
                src={"/photos/bloom.jpg"}
                alt={"Roses in bloom"}
                loading={"lazy"}
              />
              <span>
                {"Roses in bloom "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
            <button
              type={"button"}
              className={"gallery-item"}
              data-image={"/photos/chandelier.jpg"}
              data-caption={"Crystal chandelier"}
              aria-label={"View image – Crystal chandelier"}
            >
              <img
                src={"/photos/chandelier.jpg"}
                alt={"Crystal chandelier"}
                loading={"lazy"}
              />
              <span>
                {"Crystal chandelier "}
                <span aria-hidden={"true"}>{"→"}</span>
              </span>
            </button>
          </div>
          <p className={"gallery-note"}>
            {
              "Inspiration photos, some with added light effects; the design for your celebration is created individually."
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
              <p className={"eyebrow"}>{"Meet the founder"}</p>
              <h2>
                {"An eye for detail. "}
                <em>{"A heart for celebrations."}</em>
              </h2>
              <p>
                {
                  "Maheer Events is built on the belief that a celebration should feel unmistakably yours. Inspired by family occasions, travel, flowers and the quiet beauty of European spaces, our founder brings a personal touch to every composition."
                }
              </p>
              <a href={"#contact"} className={"textlink"}>
                {"Let us meet →"}
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"section shell process"}>
          <div className={"section-head"}>
            <h2>{"From first idea to final detail."}</h2>
            <p>
              {
                "A personal, considered process for a celebration that feels effortless."
              }
            </p>
          </div>
          <ol className={"steps"}>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Discover"}</h3>
              <p>{"Share your vision, date and venue."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Design"}</h3>
              <p>{"We create your moodboard and proposal."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Refine"}</h3>
              <p>{"We confirm the details together."}</p>
            </li>
            <li>
              <span className={"step-dot"} aria-hidden={"true"}></span>
              <h3>{"Celebrate"}</h3>
              <p>{"We style the space; you enjoy the moment."}</p>
            </li>
          </ol>
        </section>
        {"\n"}
        <HomeFAQ locale={locale} />
        <section id={"contact"} className={"contact-section"}>
          <div className={"shell contact-grid"}>
            <div>
              <p className={"eyebrow"}>{"Enquire"}</p>
              <h2>
                {"Let’s create something "}
                <em>{"beautiful."}</em>
              </h2>
              <p>
                {
                  "Tell us about your date, venue and vision. We’ll explore how to bring it to life together."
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
              <p className={"region"}>{"The Netherlands & Germany"}</p>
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
          <button className={"close"} data-close={""} aria-label={"Close"}>
            {"×"}
          </button>
          <div id={"eventContent"}></div>
        </div>
      </dialog>
      <dialog id={"imageDialog"}>
        <button className={"close"} data-close={""} aria-label={"Close"}>
          {"×"}
        </button>
        <img id={"lightboxImage"} alt={""} />
        <p id={"lightboxCaption"}></p>
      </dialog>
    </>
  );
}
