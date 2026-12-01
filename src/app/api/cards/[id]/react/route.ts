import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { appendCardReaction } from "@/lib/supabase/server";
import { cardReactionSchema } from "@/lib/validation";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body: unknown = await req.json();
    const parsed = cardReactionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid reaction payload" },
        { status: 400 }
      );
    }

    const entry = {
      id: nanoid(8),
      emoji: parsed.data.emoji,
      label: parsed.data.label,
      note: parsed.data.note || undefined,
      author: parsed.data.author || undefined,
      createdAt: new Date().toISOString(),
    };

    if (id === "demo") {
      return NextResponse.json({
        success: true,
        persisted: false,
        reaction: entry,
        reactions: [entry],
      });
    }

    const { persisted, reactions } = await appendCardReaction(id, entry);

    return NextResponse.json({
      success: true,
      persisted,
      reaction: entry,
      reactions,
    });
  } catch (err) {
    console.error("Reaction error:", err);
    return NextResponse.json(
      { error: "Could not send reaction" },
      { status: 500 }
    );
  }
}
