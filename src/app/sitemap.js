const baseUrl = "https://www.jamesplant.me";

export default function sitemap() {
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/design-system`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
