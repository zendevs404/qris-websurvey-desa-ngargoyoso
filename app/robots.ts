import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://kuesioner-qris-ngargoyoso.vercel.app/sitemap.xml",
  };
}
