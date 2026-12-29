import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SEO_PAGES, pageUrl } from "../utils/seo";

const setAttribute = (selector: string, attribute: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attribute, value);

// El HTML de cada página ya llega con sus etiquetas; esto las mantiene al día
// cuando se cambia de página sin recargar.
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = SEO_PAGES.find((item) => item.path === path);
    if (!page) return;

    const url = pageUrl(page.path);
    document.title = page.title;
    setAttribute('meta[name="description"]', "content", page.description);
    setAttribute('link[rel="canonical"]', "href", url);
    setAttribute('meta[property="og:title"]', "content", page.title);
    setAttribute('meta[property="og:description"]', "content", page.description);
    setAttribute('meta[property="og:url"]', "content", url);
  }, [pathname]);
}
