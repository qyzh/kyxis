export const dynamic = "force-static";

export default function sitemap() {
  return [
    {
      url: "https://thisnot.my.id",
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 1,
    },
  ];
}
