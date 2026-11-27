import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Branded 1200×630 social card: /og?title=...&section=...
 * Used as og:image / twitter:image for every page (see src/lib/seo.ts).
 */
export const runtime = "nodejs";

let logoDataUri: string | null = null;
async function getLogo(): Promise<string | null> {
  if (logoDataUri) return logoDataUri;
  try {
    const buf = await readFile(path.join(process.cwd(), "public", "icon-512.png"));
    logoDataUri = `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    logoDataUri = null;
  }
  return logoDataUri;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") || "Managed IT, Cloud & Cybersecurity Services").slice(0, 110);
  const section = (searchParams.get("section") || "Devopstrio Managed Services").slice(0, 40);
  const logo = await getLogo();
  const fontSize = title.length > 70 ? 54 : title.length > 45 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#000",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(225,29,72,0.35), transparent 45%), radial-gradient(circle at 10% 110%, rgba(225,29,72,0.18), transparent 40%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {logo ? <img src={logo} width={64} height={64} alt="" /> : null}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>Devopstrio</span>
            <span style={{ fontSize: 16, letterSpacing: 6, color: "#a1a1aa" }}>MANAGED SERVICES</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span style={{ fontSize: 22, letterSpacing: 5, color: "#f43f5e", textTransform: "uppercase" }}>{section}</span>
          <span style={{ fontSize, fontWeight: 600, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#a1a1aa" }}>
          <span>24/7 IT · Cloud · DevOps · Cybersecurity</span>
          <span style={{ color: "#fff" }}>msp.devopstrio.co.uk</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    }
  );
}
