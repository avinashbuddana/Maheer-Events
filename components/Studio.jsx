import { dictionaries } from "../lib/site.js";
const Html = ({ as: Tag, children }) => (
  <Tag dangerouslySetInnerHTML={{ __html: children }} />
);
/* Markup only; behaviour lives in public/assets/studio.js. */
export default function Studio({ locale }) {
  const { t, events, venues, styles } = dictionaries[locale];
  const options = (list) => (
    <>
      <option value="auto">{t.auto}</option>
      {list.map((x) => (
        <option key={x.id} value={x.id}>
          {x.name}
        </option>
      ))}
    </>
  );
  const tool = (id, label, icon, pressed) => (
    <button
      id={id}
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={pressed}
    >
      {icon}
    </button>
  );
  const restyle = (part, label) => (
    <button type="button" data-restyle={part}>
      <span>{label}</span> <b></b>
    </button>
  );
  return (
    <section className="studio-section" id="studio">
      <div className="shell">
        <div className="section-head studio-head">
          <div>
            <p className="eyebrow">{t.studioLabel}</p>
            <Html as="h2">{t.studioTitle}</Html>
          </div>
          <p>{t.studioText}</p>
        </div>
        <div className="studio-grid">
          <form id="planner" className="planner">
            <div className="planner-top">
              <h3>{t.studio}</h3>
              <span className="demo">
                <i></i>
                {t.demo}
              </span>
            </div>
            <label htmlFor="brief">{t.brief}</label>
            <textarea
              id="brief"
              rows={4}
              maxLength={600}
              placeholder={t.placeholder}
            ></textarea>
            <button type="button" id="example" className="small-link">
              {t.example} →
            </button>
            <div className="fields">
              <label>
                {t.eventType}
                <select id="eventChoice">{options(events)}</select>
              </label>
              <label>
                {t.venue}
                <select id="venueChoice">{options(venues)}</select>
              </label>
              <label>
                {t.guests}
                <input
                  id="guestChoice"
                  type="number"
                  min="1"
                  max="2000"
                  placeholder="80"
                />
              </label>
              <label>
                {t.style}
                <select id="styleChoice">{options(styles)}</select>
              </label>
            </div>
            <label>
              {t.palette}
              <select id="paletteChoice">{options(styles)}</select>
            </label>
            <p className="hint">{t.hint}</p>
            <button type="submit" className="button full" id="generate">
              {t.generate} <span aria-hidden="true">+</span>
            </button>
          </form>
          <div className="viewer-card" id="viewer">
            <div className="viewer-bar">
              <span>{t.preview}</span>
              <span id="viewStatus">{t.sample}</span>
            </div>
            <div className="viewport">
              <canvas
                id="vc"
                tabIndex={0}
                role="img"
                aria-label={t.preview + " – " + t.drag}
              ></canvas>
              <div id="fallback" hidden>
                <img src="/photos/wedding-floral-styling.webp" alt={t.fallbackPhoto} loading="lazy" />
                <span>{t.fallback}</span>
              </div>
              <div className="viewer-tools">
                {tool("camera", t.camera, "◐")}
                {tool("zoomIn", t.zoomIn, "+")}
                {tool("zoomOut", t.zoomOut, "−")}
                {tool("rotate", t.rotate, "⟳", false)}
              </div>
              <div className="viewer-note">{t.previewNote}</div>
            </div>
            <div className="restyle-bar" role="group" aria-label={t.restyleHint}>
              {restyle("backdrop", t.backdrop)}
              {restyle("flowers", t.flowersShort)}
              {restyle("tables", t.tablesShort)}
              {restyle("lights", t.lighting)}
            </div>
            <div className="scene-actions">
              <button type="button" id="tour">
                <i aria-hidden="true">▶</i> <span>{t.tour}</span>
              </button>
              <button type="button" id="evening" aria-pressed={false}>
                <i aria-hidden="true">☾</i> <span>{t.evening}</span>
              </button>
              <button type="button" id="savePhoto">
                <i aria-hidden="true">↓</i> <span>{t.savePhoto}</span>
              </button>
              <button type="button" id="share">
                <i aria-hidden="true">↗</i>{" "}
                <span aria-live="polite">{t.share}</span>
              </button>
            </div>
            <div className="viewer-foot">
              <span>{t.drag}</span>
              <span aria-hidden="true">3D</span>
            </div>
          </div>
        </div>
        <div className="concept" id="concept" aria-live="polite">
          <div>
            <p className="eyebrow">{t.concept}</p>
            <h3 id="conceptTitle"></h3>
            <div id="swatches" className="swatches"></div>
          </div>
          <div className="concept-details">
            <div>
              <strong>{t.layout}</strong>
              <p id="layoutResult"></p>
            </div>
            <div>
              <strong>{t.flowers}</strong>
              <p id="flowerResult"></p>
            </div>
            <div>
              <strong>{t.lighting}</strong>
              <p id="lightResult"></p>
            </div>
          </div>
          <div className="concept-actions">
            <button className="button" type="button" id="enquireConcept">
              {t.requestConcept} →
            </button>
            <button className="textlink" type="button" id="saveConcept">
              {t.download} ↓
            </button>
          </div>
        </div>
        <p className="disclaimer">{t.disclaimer}</p>
      </div>
    </section>
  );
}
