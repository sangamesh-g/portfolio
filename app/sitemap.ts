import { domain, projects } from "../lib/content";
export const dynamic = "force-static";
export default function sitemap() {
  return domain
    ? [
        "/",
        "/profile/",
        "/notebook/",
        ...projects.map((p) => "/work/" + p.slug + "/"),
      ].map((path) => ({ url: new URL(path, domain).href }))
    : [];
}
