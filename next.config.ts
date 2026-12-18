import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Content hash of the vendored shared UI files; see src/lib/ui-url.ts.
const uiDir = path.join(process.cwd(), "node_modules/aladdin-ui/v1");
const uiHash = crypto
  .createHash("sha256")
  .update(["sprite.svg", "tokens.css", "components.css", "motion.js"].map((f) => fs.readFileSync(path.join(uiDir, f))).join("\n"))
  .digest("hex")
  .slice(0, 10);

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_UI_V: uiHash },
};

export default nextConfig;
