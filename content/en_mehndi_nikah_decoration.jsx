import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_en_mehndi_nikah_decoration() {
  const locale = "en",
    event = "mehndi";
  return (
    <>
      <a href={"#main"} className={"skip"}>
        {"Skip to content"}
      </a>
      <Header locale={locale} event={event} />
      <main id={"main"}>
        <div className={"shell service-page"}>
          <nav className={"breadcrumbs"} aria-label={"Breadcrumb"}>
            <a href={"/en"}>{"Home"}</a>
            <span aria-hidden={"true"}>{"/"}</span>
            <a href={"/en#events"}>{"Celebrations"}</a>
            <span aria-hidden={"true"}>{"/"}</span>
            <span>{"Henna night & ceremony"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"The Netherlands & Germany"}</p>
              <h1>{"Henna night & ceremony decoration"}</h1>
              <p>
                {
                  "From colourful henna nights to an understated wedding ceremony, our approach celebrates tradition while making room for personal taste. Think floral stages, delicate garlands, thoughtful seating and atmospheric lanterns."
                }
              </p>
              <a className={"button"} href={"/en?event=mehndi#contact"}>
                {"Enquire →"}
              </a>
            </div>
            <figure className={"detail-photo"}>
              <img
                src={"/photos/henna-ceremony-stage.jpeg"}
                alt={"Henna night and ceremony stage with gold chairs, floral arrangements and an arched backdrop"}
                fetchPriority={"high"}
              />
              <figcaption>{"Henna night & ceremony stage"}</figcaption>
            </figure>
          </section>
        </div>
        {"\n"}
        <section className={"detail-intro"}>
          <div className={"shell detail-intro-grid"}>
            <div>
              <h2>{"What we style"}</h2>
              <p style={{ marginTop: "20px" }}>
                {
                  "Share the traditions, colour stories and ceremony format that are important to your family. We can discuss staging, photo areas, flowers and the way guests move through each moment, rather than imposing a single look."
                }
              </p>
              <a className={"textlink"} href={"/en/3d-event-design-studio?event=mehndi#studio"}>
                {"Explore the virtual design studio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Stage & swing"}</li>
                <li>{"Garlands & florals"}</li>
                <li>{"Lanterns & seating"}</li>
              </ul>
              <p style={{ marginTop: "18px", fontSize: "14px" }}>
                {"Subject to location, availability and individual quotation."}
              </p>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"shell detail-faq"}>
          <h2>{"Frequently asked questions"}</h2>
          <div>
            <details>
              <summary>{"Can the design reflect our own traditions?"}</summary>
              <p>
                {
                  "Yes. We start by listening to the family’s preferences and ceremony requirements."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Can the henna night and ceremony have different colour palettes?"}
              </summary>
              <p>
                {
                  "Yes. Each event can have its own visual direction while sharing selected design elements if desired."
                }
              </p>
            </details>
          </div>
        </section>
        {"\n"}
        <section className={"related-section"}>
          <div className={"shell"}>
            <h2>{"Other celebrations"}</h2>
            <div className={"related-list"}>
              <a href={"/en/wedding-floral-design"}>
                {"Weddings "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/en/engagement-decoration"}>
                {"Engagements "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/en/birthday-event-styling"}>
                {"Birthdays "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/en/baby-bridal-shower-styling"}>
                {"Baby & bridal showers "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/en/corporate-event-styling"}>
                {"Brand events "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"detail-cta"}>
          <div className={"shell"}>
            <h2>{"Tell us about your plans"}</h2>
            <a className={"button"} href={"/en?event=mehndi#contact"}>
              {"Enquire →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
