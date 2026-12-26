import { notFound } from "next/navigation";
import { routes, pageMetadata } from "../../lib/site.js";
import SitePage from "../../components/SitePage.jsx";
export async function generateMetadata({ params }) {
  const { locale } = await params,
    info = routes["/" + locale];
  if (!info) return {};
  return pageMetadata(info);
}
export default async function Home({ params }) {
  const { locale } = await params,
    path = "/" + locale;
  if (!routes[path]) notFound();
  return <SitePage path={path} />;
}
