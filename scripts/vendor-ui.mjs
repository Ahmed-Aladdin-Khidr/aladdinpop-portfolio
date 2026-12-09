// Copies the pinned aladdin-ui design system (package.json devDependency) into public/ so it is served same-origin.
import fs from "node:fs";
const src = "node_modules/aladdin-ui/v1", dst = "public/aladdin-ui/v1";
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log("aladdin-ui vendored ->", dst);
