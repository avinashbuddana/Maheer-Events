import { dictionaries, phone, email, social } from "../lib/site.js";
import { studioCopy } from "../content/studio.js";
import { Header, Footer } from "./Shell.jsx";
import Studio from "./Studio.jsx";
import ContactForm from "./ContactForm.jsx";
export default function StudioPage({ locale }) {
  const { t, events } = dictionaries[locale],
    c = studioCopy[locale];
  return (
    <>
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <Header locale={locale} event="studio" />
      <main id="main">
        <div className="shell service-page studio-intro">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href={"/" + locale}>{locale === "de" ? "Startseite" : "Home"}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.crumb}</span>
          </nav>
          <h1>{c.h1}</h1>
          <div>
            <p>{c.intro}</p>
            <a className="button" href="#studio">
              {c.cta} ↓
            </a>
          </div>
        </div>
        <Studio locale={locale} />
        <section className="section shell process">
          <div className="section-head">
            <h2>{c.stepsTitle}</h2>
          </div>
          <ol className="steps">
            {c.steps.map(([title, body]) => (
              <li key={title}>
                <span className="step-dot" aria-hidden="true"></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="detail-intro">
          <div className="shell studio-about">
            <h2>{c.aboutTitle}</h2>
            <div>
              {c.about.map(([title, body]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="shell detail-faq">
          <h2>{c.faqTitle}</h2>
          <div>
            {c.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="related-section">
          <div className="shell">
            <h2>{c.eventsTitle}</h2>
            <div className="related-list">
              {events.map((e) => (
                <a key={e.id} href={e.url}>
                  {e.name} <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow">{t.contact}</p>
              <h2 dangerouslySetInnerHTML={{ __html: t.contactTitle }} />
              <p>{t.contactText}</p>
              <a
                className="contact-ig"
                href={social}
                target="_blank"
                rel="noopener"
              >
                @maheer.events →
              </a>
              <p className="region">{t.region}</p>
              <div className="contact-direct">
                <a href={"tel:" + phone}>+49 163 1759541</a>
                <a href={"mailto:" + email}>{email}</a>
              </div>
            </div>
            <ContactForm locale={locale} />
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
