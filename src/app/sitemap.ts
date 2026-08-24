import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    "",
    "/products",
    "/solutions",
    "/pricing",
    "/integrations",
    "/company",
    "/contact",
    "/support",
    "/security",
    "/trust",
    "/developers",
    "/legal/terms",
    "/legal/privacy",
    "/legal/refunds",
    "/legal/cookies",
    "/legal/acceptable-use",
    "/legal/ai-policy",
    "/legal/security",
    "/checkout/success",
    "/checkout/cancel",
  ];

  return routes.map((r) => ({
    url: `${site.url}${r}`,
    lastModified: now,
    changeFrequency: r === "" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r.startsWith("/legal") ? 0.3 : 0.7,
  }));
}
