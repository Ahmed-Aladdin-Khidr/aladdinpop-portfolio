import fs from "node:fs";
import path from "node:path";
import { ui } from "@/lib/ui-url";

// Inlines the aladdin-ui sprite once per page (cross-origin <use> is not allowed by browsers).
const svg = fs.readFileSync(path.join(process.cwd(), "node_modules/aladdin-ui/v1/sprite.svg"), "utf8");

export function Sprite() {
  return <div hidden aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}

export function Icon({ id, className, size = 24 }: { id: string; className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} aria-hidden="true" focusable="false">
      <use href={`${ui("sprite.svg")}#${id}`} />
    </svg>
  );
}
