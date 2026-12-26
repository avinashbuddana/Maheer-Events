import { pages } from "../content/pages.jsx";
import { routes, schema, dictionaries, slugs } from "../lib/site.js";
import Interactions from "./Interactions.jsx";
const safeJSON = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
export default function SitePage({ path }) {
  const Page = pages[path],
    info = routes[path],
    home = info.slug === "home",
    studio = home || info.event === "studio",
    structured = schema(info);
  return (
    <>
      <Page />
      {structured && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJSON(structured) }}
        />
      )}
      {studio && (
        <script
          type="application/json"
          id="siteData"
          dangerouslySetInnerHTML={{
            __html: safeJSON({
              ...dictionaries[info.locale],
              studioPath: "/" + info.locale + "/" + slugs.studio[info.locale],
            }),
          }}
        />
      )}
      <Interactions home={home} studio={studio} />
    </>
  );
}
