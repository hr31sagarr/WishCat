import { ImageResponse } from "next/og";
import { resolveCard } from "@/lib/cardLoader";
import { OCCASION_MAP } from "@/lib/cardTemplates";
import type { Occasion } from "@/types/card";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ d?: string; s?: string }>;
}) {
  const { id } = await params;
  const sp = searchParams ? await searchParams : {};
  const card = await resolveCard(id, sp?.d, sp?.s);

  const receiver = card?.receiver_name ?? "Someone Special";
  const sender = card?.sender_name ?? "A Friend";
  const color = card?.theme_color ?? "#EB6F82";
  const occasionMeta =
    OCCASION_MAP[(card?.occasion as Occasion) || "general"] ??
    OCCASION_MAP.general;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFF9F5",
          padding: "48px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#FFFFFF",
            borderRadius: "36px",
            border: "3px solid #F1DDD6",
            padding: "48px 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "10px 26px",
              borderRadius: "999px",
              backgroundColor: color,
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            WishCat Love Post • {occasionMeta.label}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 30,
                color: "#7C635E",
                marginBottom: "14px",
              }}
            >
              Sealed With Love &amp; Purrs
            </div>
            <div
              style={{
                fontSize: 74,
                fontWeight: 700,
                color: "#3B2624",
                lineHeight: 1.1,
              }}
            >
              For {receiver}
            </div>
            <div
              style={{
                fontSize: 32,
                color: color,
                marginTop: "20px",
                fontWeight: 600,
              }}
            >
              With love from {sender}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              color: "#9E7D77",
            }}
          >
            Tap to break the wax seal &amp; open your letter
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
