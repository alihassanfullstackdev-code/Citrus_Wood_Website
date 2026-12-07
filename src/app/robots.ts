import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/cart", "/checkout"],
      },
    ],
    sitemap: "https://www.citruswoodofficial.com/sitemap.xml",
    host: "https://www.citruswoodofficial.com",
  };
}
