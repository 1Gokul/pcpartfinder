import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
  canonical?: string;
  noindex?: boolean;
  nofollow?: boolean;
}

const DEFAULT_TITLE = "PC Part Finder";
const DEFAULT_DESCRIPTION = "Search for PC components across major Indian stores and build your next PC.";

export function useSEO({
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage,
  ogType = "website",
  twitterCard = "summary_large_image",
  canonical,
  noindex = false,
  nofollow = false,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${DEFAULT_TITLE}` : DEFAULT_TITLE;

    document.title = fullTitle;

    const updateMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = name;
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    const updateProperty = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", property);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    const updateLink = (rel: string, href: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!link) {
        link = document.createElement("link");
        link.rel = rel;
        document.head.appendChild(link);
      }
      link.href = href;
    };

    const updateRobots = () => {
      let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "robots";
        document.head.appendChild(meta);
      }
      const directives = [];
      if (noindex) directives.push("noindex");
      if (nofollow) directives.push("nofollow");
      meta.content = directives.length > 0 ? directives.join(", ") : "index, follow";
    };

    updateMeta("description", description ?? DEFAULT_DESCRIPTION);
    updateProperty("og:title", ogTitle ?? fullTitle);
    updateProperty("og:description", ogDescription ?? description ?? DEFAULT_DESCRIPTION);
    updateProperty("og:type", ogType);
    if (ogImage) updateProperty("og:image", ogImage);
    updateProperty("twitter:card", twitterCard);
    updateProperty("twitter:title", ogTitle ?? fullTitle);
    updateProperty("twitter:description", ogDescription ?? description ?? DEFAULT_DESCRIPTION);
    if (ogImage) updateProperty("twitter:image", ogImage);
    if (canonical) updateLink("canonical", canonical);
    updateRobots();

    return () => {
      document.title = DEFAULT_TITLE;
      updateMeta("description", DEFAULT_DESCRIPTION);
      updateProperty("og:title", DEFAULT_TITLE);
      updateProperty("og:description", DEFAULT_DESCRIPTION);
      updateProperty("og:type", "website");
      updateProperty("twitter:card", "summary_large_image");
      updateProperty("twitter:title", DEFAULT_TITLE);
      updateProperty("twitter:description", DEFAULT_DESCRIPTION);
      updateRobots();
    };
  }, [title, description, ogTitle, ogDescription, ogImage, ogType, twitterCard, canonical, noindex, nofollow]);
}