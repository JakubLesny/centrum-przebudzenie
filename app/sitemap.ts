import { MetadataRoute } from "next";
import {
  getAllPostSlugs,
  getAllServiceSlugs,
  getAllNewsSlugs,
  getAllEventSlugs,
} from "@/lib/sanity/queries";

const BASE_URL = "https://www.przebudzeniecentrum.pl";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [postSlugs, serviceSlugs, newsSlugs, eventSlugs] = await Promise.all([
    getAllPostSlugs(),
    getAllServiceSlugs(),
    getAllNewsSlugs(),
    getAllEventSlugs(),
  ]);

  // Strony statyczne
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/o-nas`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/oferta`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/aktualnosci`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/wydarzenia`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/kontakt`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Podstrony usług (wysoki priorytet — SEO na frazy lokalne)
  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map(
    (s: { slug: string }) => ({
      url: `${BASE_URL}/oferta/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })
  );

  // Posty blogowe
  const blogPages: MetadataRoute.Sitemap = postSlugs.map(
    (s: { slug: string }) => ({
      url: `${BASE_URL}/blog/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })
  );

  // Aktualności
  const newsPages: MetadataRoute.Sitemap = newsSlugs.map(
    (s: { slug: string }) => ({
      url: `${BASE_URL}/aktualnosci/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "never" as const,
      priority: 0.5,
    })
  );

  // Wydarzenia
  const eventPages: MetadataRoute.Sitemap = eventSlugs.map(
    (s: { slug: string }) => ({
      url: `${BASE_URL}/wydarzenia/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })
  );

  return [
    ...staticPages,
    ...servicePages,
    ...blogPages,
    ...newsPages,
    ...eventPages,
  ];
}
