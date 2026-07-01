import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://kuesioner-qris-ngargoyoso.vercel.app";
  const routes = ["", "/kuesioner", "/dashboard"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
