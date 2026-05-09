import { NextRequest, NextResponse } from "next/server";
import { generateItinerary } from "@/lib/groq";
import type { TripRequest } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { destination, days, budget, style, notes } = await req.json() as TripRequest;

    if (!destination?.trim()) {
      return NextResponse.json({ error: "destination is required" }, { status: 400 });
    }
    if (!days || days < 1 || days > 14) {
      return NextResponse.json({ error: "days must be between 1 and 14" }, { status: 400 });
    }

    const itinerary = await generateItinerary(
      destination,
      days,
      budget ?? "medium",
      style ?? "mix",
      notes ?? ""
    );

    return NextResponse.json(itinerary);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate itinerary" }, { status: 500 });
  }
}
