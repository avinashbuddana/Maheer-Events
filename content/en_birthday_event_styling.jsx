import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_en_birthday_event_styling() {
  const locale = "en",
    event = "birthday";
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
            <span>{"Birthdays"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"The Netherlands & Germany"}</p>
              <h1>{"Birthday decoration & celebration styling"}</h1>
              <p>
                {
                  "A milestone birthday deserves a setting that reflects the guest of honour. We bring together a focal backdrop, table details, flowers and light in a palette that feels personal rather than generic."
                }
              </p>
              <a className={"button"} href={"/en?event=birthday#contact"}>
                {"Enquire →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/birthday-3d.jpg"}
                alt={
                  "Birthday decoration & celebration styling – 3D design concept"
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
                  "For intimate dinners or larger birthday parties, we discuss the space, guests, preferred atmosphere and key moments such as the cake or welcome. The concept is shaped around these details."
                }
              </p>
              <a className={"textlink"} href={"/en/3d-event-design-studio?event=birthday#studio"}>
                {"Explore the virtual design studio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Statement backdrop"}</li>
                <li>{"Cake & table styling"}</li>
                <li>{"Atmospheric lighting"}</li>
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
                {"Do you style adult birthdays as well as family celebrations?"}
              </summary>
              <p>
                {
                  "Yes. We explore the occasion and guest profile to create a suitable visual direction."
                }
              </p>
            </details>
            <details>
              <summary>{"Can the colour palette match a theme?"}</summary>
              <p>
                {
                  "Share your inspiration and preferred colours. We can build the concept around a coordinated palette."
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
              <a href={"/en/mehndi-nikah-decoration"}>
                {"Mehndi & Nikah "}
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
            <a className={"button"} href={"/en?event=birthday#contact"}>
              {"Enquire →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
