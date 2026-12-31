import { games } from "@/config/games";
import { siteUrl } from "@/config/site";

export default function sitemap() {
  return ["", games.orbitalWarfare.page, "/privacy"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));
}
