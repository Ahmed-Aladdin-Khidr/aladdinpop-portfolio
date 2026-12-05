import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = `${site.name} — ${site.headline}`;

export default function Image() {
  return ogImage({ title: site.name, badge: site.headline });
}
