export type SiteMeta = {
  title: string;
  description: string;
  image: string;
  path?: string;
  type?: "website" | "article";
};

export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") || "https://play-core-eight.vercel.app";
export const SITE_NAME = "PlayCore";
export const SITE_DESCRIPTION = "Discover free-to-play PC and browser games. Browse, filter, and save your favorites on PlayCore.";
export const SITE_OG_IMAGE = "/og-image.png";

const toAbsoluteUrl = (value: string) => {
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
};

export const createMeta = ({ title, description, image, path = "/", type = "website" }: SiteMeta) => {
  const url = toAbsoluteUrl(path);
  const imageUrl = toAbsoluteUrl(image);

  return [
    { title },
    { name: "description", content: description },
    { name: "theme-color", content: "#0e1116" },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
  ];
};
