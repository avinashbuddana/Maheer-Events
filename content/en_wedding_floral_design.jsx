import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_en_wedding_floral_design() {
  const locale = "en",
    event = "wedding";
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
            <span>{"Weddings"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"The Netherlands & Germany"}</p>
              <h1>{"Wedding flowers & event styling"}</h1>
              <p>
                {
                  "Wedding styling should feel like an extension of your story, not a collection of standard decorations. We shape the ceremony, dinner and reception into one cohesive visual experience, with flowers, light and layered textures."
                }
              </p>
              <a className={"button"} href={"/en?event=wedding#contact"}>
                {"Enquire →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/maheer-wedding.webp"}
                alt={"Gold ring arch with roses, candles and a Maheer Events welcome sign"}
                fetchPriority={"high"}
              />
              <figcaption className={"photo-tagline"}>
                <strong>{"Your love story, in full bloom"}</strong>
                <small>{"3D design concept by Maheer Events"}</small>
              </figcaption>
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
                  "Begin with the atmosphere you want: a garden ceremony, a historic venue or an intimate private dinner. We consider the setting, seasonal flowers, table proportions and practical installation requirements before proposing a concept."
                }
              </p>
              <a className={"textlink"} href={"/en/3d-event-design-studio?event=wedding#studio"}>
                {"Explore the virtual design studio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Ceremony styling"}</li>
                <li>{"Reception & tables"}</li>
                <li>{"Floral installations"}</li>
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
              <summary>
                {"Can you style both the ceremony and reception?"}
              </summary>
              <p>
                {
                  "Yes, the concept can connect both spaces through colours, material choices and recurring floral details. Final scope depends on your venue."
                }
              </p>
            </details>
            <details>
              <summary>
                {"When should we enquire about wedding flowers?"}
              </summary>
              <p>
                {
                  "Share your date and venue as early as possible. We can then confirm availability and discuss a realistic installation plan."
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
              <a href={"/en/engagement-decoration"}>
                {"Engagements "}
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
            <a className={"button"} href={"/en?event=wedding#contact"}>
              {"Enquire →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
