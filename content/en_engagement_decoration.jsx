import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_en_engagement_decoration() {
  const locale = "en",
    event = "engagement";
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
            <span>{"Engagements"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"The Netherlands & Germany"}</p>
              <h1>{"Engagement & proposal decoration"}</h1>
              <p>
                {
                  "An engagement has its own emotional rhythm. We design an intimate backdrop for the proposal, ring exchange or dinner, using thoughtful candlelight, blooms and personal details without overwhelming the moment."
                }
              </p>
              <a className={"button"} href={"/en?event=engagement#contact"}>
                {"Enquire →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/engagement-proposal.jpeg"}
                alt={"Engagement backdrop with pink and white flowers and crystal chandeliers"}
                fetchPriority={"high"}
              />
              <figcaption>{"Engagement decoration"}</figcaption>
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
                  "From a quiet garden to a family celebration, styling can center the guest of honour and the space. Tell us whether the plan is a private surprise or a gathering so we can propose appropriate florals and focal points."
                }
              </p>
              <a className={"textlink"} href={"/en/3d-event-design-studio?event=engagement#studio"}>
                {"Explore the virtual design studio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Proposal backdrop"}</li>
                <li>{"Candlelight"}</li>
                <li>{"Personal details"}</li>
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
              <summary>{"Can you help with a surprise proposal?"}</summary>
              <p>
                {
                  "We can discuss a discreet concept, access and timing with the person organising the surprise."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Can the décor be adapted for a family engagement party?"}
              </summary>
              <p>
                {
                  "Yes. We can develop an arch or focal installation, dining details and lighting to suit the guest count."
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
              <a href={"/en/birthday-event-styling"}>
                {"Birthdays "}
                <span aria-hidden={"true"}>{"→"}</span>
              </a>
              <a href={"/en/henna-night-ceremony-decoration"}>
                {"Henna night & ceremony "}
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
            <a className={"button"} href={"/en?event=engagement#contact"}>
              {"Enquire →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
