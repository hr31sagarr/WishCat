import { NextRequest, NextResponse } from "next/server";
import { deleteExpiredCards } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  // Check authorization header against CRON_SECRET if configured
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { deletedCards } = await deleteExpiredCards();
    return NextResponse.json({
      success: true,
      message: `Cleaned up ${deletedCards} expired cards.`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Cron cleanup error:", error);
    return NextResponse.json(
      { error: "Failed to perform cleanup" },
      { status: 500 }
    );
  }
}
