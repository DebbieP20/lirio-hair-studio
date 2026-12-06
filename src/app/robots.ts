import type { MetadataRoute } from "next";

// A concept site: search engines are asked not to list it, so nobody mistakes it for a real café.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
