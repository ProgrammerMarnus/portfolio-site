import type { MetadataRoute } from "next";

const BASE_URL = "https://portfolio-site-beta-rosy-22.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${BASE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/projects/capstone`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    { url: `${BASE_URL}/skills`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE_URL}/cv`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
