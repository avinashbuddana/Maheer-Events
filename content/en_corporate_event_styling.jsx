import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_en_corporate_event_styling() {
  const locale = "en",
    event = "corporate";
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
            <span>{"Brand events"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"The Netherlands & Germany"}</p>
              <h1>{"Corporate event styling & floral installations"}</h1>
              <p>
                {
                  "Design a memorable setting for a brand gathering, product launch, dinner or special event. We bring a considered visual direction to floral installations, entrance details, table styling and photo moments."
                }
              </p>
              <a className={"button"} href={"/en?event=corporate#contact"}>
                {"Enquire →"}
              </a>
            </div>
            <figure className={"detail-photo"}>
              <img
                src={"/photos/corporate-3d.jpg"}
                alt={
                  "Corporate event styling & floral installations – 3D design concept"
                }
                fetchPriority={"high"}
              />
              <figcaption>{"3D design concept"}</figcaption>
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
                  "We start with the purpose of the event, brand colours, venue and expected guest flow. From a single statement floral piece to a coordinated venue concept, the scope is shaped around the brief."
                }
              </p>
              <a className={"textlink"} href={"/en/3d-event-design-studio?event=corporate#studio"}>
                {"Explore the virtual design studio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Branded installation"}</li>
                <li>{"Dinner styling"}</li>
                <li>{"Entrance & photo area"}</li>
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
              <summary>{"Can the florals reflect our brand palette?"}</summary>
              <p>
                {
                  "Yes. Share your brand guidelines and we can discuss a styling direction that reflects them."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Can you style an entrance or photo area only?"}
              </summary>
              <p>
                {
                  "Yes. A proposal can focus on selected installations or areas; scope is confirmed individually."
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
              <a href={"/en/mehndi-nikah-decoration"}>
                {"Mehndi & Nikah "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/en/baby-bridal-shower-styling"}>
                {"Baby & bridal showers "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section className={"detail-cta"}>
          <div className={"shell"}>
            <h2>{"Tell us about your plans"}</h2>
            <a className={"button"} href={"/en?event=corporate#contact"}>
              {"Enquire →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
