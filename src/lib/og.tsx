import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 627 };

// Local font file: the build must not depend on the network. Noto Sans, OFL.
const font = () => readFile(join(process.cwd(), "src/assets/noto-sans-regular.ttf"));

export async function ogImage({ title, badge }: { title: string; badge: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0d12",
          color: "#e7eaf0",
          padding: "72px 80px",
          fontFamily: "Noto Sans",
        }}
      >
        <div style={{ width: 120, height: 10, background: "#818cf8", borderRadius: 999 }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{title}</div>
          <div style={{ fontSize: 38, color: "#a5b4fc", marginTop: 24 }}>{badge}</div>
        </div>
        <div style={{ fontSize: 30, color: "#a3adbd" }}>aladdinpop.com</div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Noto Sans", data: await font(), weight: 400, style: "normal" }] },
  );
}
