import { Header, Footer, HomeFAQ } from "../components/Shell.jsx";
import ContactForm from "../components/ContactForm.jsx";
export default function Page_en_baby_bridal_shower_styling() {
  const locale = "en",
    event = "shower";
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
            <span>{"Baby & bridal showers"}</span>
          </nav>
          <section className={"detail-hero"}>
            <div>
              <p className={"eyebrow"}>{"The Netherlands & Germany"}</p>
              <h1>{"Baby shower & bridal shower styling"}</h1>
              <p>
                {
                  "Celebrate a new chapter with flowers, carefully placed details and a welcoming table setting. We design soft or expressive palettes to suit the guest of honour and the venue."
                }
              </p>
              <a className={"button"} href={"/en?event=shower#contact"}>
                {"Enquire →"}
              </a>
            </div>
            <figure className={"detail-photo "}>
              <img
                src={"/photos/baby-shower.webp"}
                alt={"Baby shower with pastel balloons, flowers and a sofa"}
                fetchPriority={"high"}
              />
              <figcaption>{"Baby shower styling"}</figcaption>
            </figure>
          </section>
        </div>
        {"\n"}
        <section className={"shell shower-gallery"}>
          <figure>
            <img src={"/photos/bridal-shower.webp"} alt={"Bridal shower with pink florals and illuminated backdrop"} loading={"lazy"} />
            <figcaption>{"Bridal shower styling"}</figcaption>
          </figure>
        </section>
        <section className={"detail-intro"}>
          <div className={"shell detail-intro-grid"}>
            <div>
              <h2>{"What we style"}</h2>
              <p style={{ marginTop: "20px" }}>
                {
                  "Bring us your ideas for the welcome, dessert table, floral backdrop and gathering spaces. Together we can choose focal pieces and details that complement the celebration rather than crowd the room."
                }
              </p>
              <a className={"textlink"} href={"/en/3d-event-design-studio?event=shower#studio"}>
                {"Explore the virtual design studio →"}
              </a>
            </div>
            <div>
              <ul className={"detail-feature-list"}>
                <li>{"Floral backdrop"}</li>
                <li>{"Dessert styling"}</li>
                <li>{"Welcome details"}</li>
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
              <summary>{"Can I request a neutral or pastel palette?"}</summary>
              <p>
                {
                  "Yes. Share your preferred colours and atmosphere and we can explore a coordinated concept."
                }
              </p>
            </details>
            <details>
              <summary>
                {"Can the styling accommodate a small home gathering?"}
              </summary>
              <p>
                {
                  "Yes, we can discuss your available space and suggest appropriate focal details."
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
              <a href={"/en/henna-night-ceremony-decoration"}>
                {"Henna night & ceremony "}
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
            <a className={"button"} href={"/en?event=shower#contact"}>
              {"Enquire →"}
            </a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
