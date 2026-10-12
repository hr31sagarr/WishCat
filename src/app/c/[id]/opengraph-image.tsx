import { ImageResponse } from "next/og";
import { fetchCardById } from "@/lib/supabase/server";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const revalidate = 86400; // Cache OpenGraph image for 24 hours

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const card = await fetchCardById(id);

  const name = card?.receiver_name || "Special Someone";
  const occasion = card?.occasion === "anniversary" ? "Anniversary" : "Birthday";
  const occasionEmoji = occasion === "Birthday" ? "🎂" : "💖";
  const messagePreview = card?.message
    ? card.message.length > 110
      ? `${card.message.slice(0, 107)}...`
      : card.message
    : "A personalized animated wish card delivered with love & purrs!";

  const catEmoji =
    card?.cat_id === "party" ? "🎉 🐱" : card?.cat_id === "sleepy" ? "💤 😸" : "😼 🐾";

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
          background: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 40%, #fef3c7 100%)",
          padding: "60px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Decorative corner borders */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            border: "3px dashed #f59e0b",
            borderRadius: 36,
          }}
        />

        {/* Brand Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontSize: 32,
              background: "#ea580c",
              color: "#ffffff",
              padding: "6px 20px",
              borderRadius: 50,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 4px 12px rgba(234, 88, 12, 0.25)",
            }}
          >
            <span>{occasionEmoji}</span>
            <span>{occasion} WishCat</span>
          </div>
        </div>

        {/* Mascot Avatar */}
        <div
          style={{
            fontSize: 76,
            marginBottom: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {catEmoji}
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: "#1c1917",
            textAlign: "center",
            marginBottom: 16,
            letterSpacing: "-0.02em",
          }}
        >
          A Special Wish for {name}!
        </div>

        {/* Message Preview Box */}
        <div
          style={{
            display: "flex",
            maxWidth: 900,
            background: "rgba(255, 255, 255, 0.9)",
            border: "2px solid #fed7aa",
            borderRadius: 24,
            padding: "20px 32px",
            fontSize: 26,
            color: "#44403c",
            fontStyle: "italic",
            textAlign: "center",
            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          }}
        >
          &ldquo;{messagePreview}&rdquo;
        </div>

        {/* Footer info */}
        <div
          style={{
            marginTop: 28,
            fontSize: 20,
            fontWeight: 700,
            color: "#d97706",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>🐾</span>
          <span>Tap link to unwrap your animated card & see the surprise!</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
