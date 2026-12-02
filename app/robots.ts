import { domain } from "../lib/content";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(domain ? { sitemap: domain + "/sitemap.xml" } : {}),
  };
}
