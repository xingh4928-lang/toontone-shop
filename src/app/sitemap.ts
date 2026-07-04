import { MetadataRoute } from "next";
export const dynamic = "force-static";
import characters from "@/data/characters.json";
import { Character } from "@/types/character";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://toontone.shop";
  const routes = [
    {
      url: base + "/",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: base + "/play/",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: base + "/practice/",
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: base + "/about/",
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
  ];
  const characterRoutes = (characters as Character[]).map((c) => ({
    url: base + "/practice/" + c.slug + "/",
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...routes, ...characterRoutes];
}
