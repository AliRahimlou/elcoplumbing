import type { MetadataRoute } from "next";

const BASE_URL = "https://elcoplumbing.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const services = [
    "emergency-plumbing",
    "drain-cleaning",
    "water-heater",
    "sewer-repair",
    "pipe-repair",
  ];

  const cities = [
    "marietta", "kennesaw", "roswell", "alpharetta", "smyrna", "acworth",
    "woodstock", "canton", "dallas", "powder-springs", "austell", "douglasville",
    "sandy-springs", "dunwoody", "brookhaven", "decatur", "tucker", "lawrenceville",
    "duluth", "suwanee", "johns-creek", "cumming", "holly-springs", "cartersville",
    "covington", "conyers", "peachtree-city", "newnan", "fayetteville",
    "mableton", "vinings", "east-cobb", "west-cobb", "atlanta", "buckhead",
    "midtown-atlanta",
  ];

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...services.map((slug) => ({
      url: `${BASE_URL}/services/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cities.map((city) => ({
      url: `${BASE_URL}/plumber/${city}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
