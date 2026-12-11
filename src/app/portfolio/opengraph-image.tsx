import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { projects } from "@/content/projects";

// The link preview for the private portfolio page.
export const alt = `My Portfolio · ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Built once at deploy time: the files read here are not available to the Cloudflare Worker at runtime.
export const dynamic = "force-static";

export default async function PortfolioImage() {
  const [serif, serifItalic, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/fonts/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "src/fonts/InstrumentSerif-Italic.ttf")),
    readFile(join(process.cwd(), "public/assets/baiden-creatives-logo-white.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const client = projects.filter((p) => !p.inHouse);
  const live = client.filter((p) => p.externalUrl).length;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: "64px 80px",
          fontFamily: "Instrument Serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <img src={logoSrc} width={230} height={63} alt="" />
          <span style={{ fontSize: 26, color: "#777777", letterSpacing: 4 }}>PORTFOLIO</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 150, lineHeight: 0.9, letterSpacing: -3 }}>My Portfolio</span>
          <span style={{ fontSize: 46, fontStyle: "italic", color: "#bbbbbb", marginTop: 18 }}>Websites, stores, brands and interfaces.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #333333", paddingTop: 22, fontSize: 28, color: "#888888" }}>
          <span>
            {client.length} projects · {live} live sites · Accra, Ghana
          </span>
          <span>baidencreatives.org</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
      ],
    },
  );
}
