import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://iron-gate-fitness.vercel.app";
  const pages = [
    "",
    "/programs",
    "/trainers",
    "/pricing",
    "/locations",
    "/results",
    "/trial",
    "/faq",
  ];
  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}
