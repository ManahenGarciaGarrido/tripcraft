import Groq from "groq-sdk";
import type { TripItinerary } from "@/types";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = "llama-3.3-70b-versatile";

export async function generateItinerary(
  destination: string,
  days: number,
  budget: string,
  style: string,
  notes: string
): Promise<TripItinerary> {
  const budgetMap: Record<string, string> = {
    low: "budget travel (hostels, street food, free activities)",
    medium: "mid-range travel (3-star hotels, local restaurants, paid attractions)",
    high: "luxury travel (4-5 star hotels, fine dining, exclusive experiences)",
  };
  const styleMap: Record<string, string> = {
    adventure: "outdoor activities, hiking, sports, nature",
    culture: "museums, historical sites, art galleries, local traditions",
    relaxing: "beaches, spas, slow-paced sightseeing, leisure",
    food: "food tours, local markets, cooking classes, top restaurants",
    mix: "balanced mix of culture, food, leisure and some activity",
  };

  const completion = await groq.chat.completions.create({
    model: MODEL,
    temperature: 0.7,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are an expert travel planner. Create a detailed day-by-day itinerary.
Return ONLY valid JSON with this exact shape:
{
  "destination": "<city/country>",
  "total_days": <number>,
  "overview": "<2-3 sentence trip overview>",
  "days": [
    {
      "day": <number>,
      "title": "<catchy day title e.g. 'Art, History & Hidden Gems'>",
      "activities": [
        {
          "time": "morning" | "afternoon" | "evening",
          "activity": "<activity name>",
          "description": "<what to do, see or experience, 1-2 sentences>",
          "estimated_cost": "<e.g. 'Free', '€10-15', '$30'>",
          "tip": "<optional insider tip>"
        }
      ],
      "restaurant_recommendation": "<name + why it's great + approximate price range>",
      "daily_budget_estimate": "<e.g. '€80-120 per person'>"
    }
  ],
  "total_budget_estimate": "<full trip estimate per person>",
  "best_time_to_visit": "<months + brief reason>",
  "essential_tips": ["<tip 1>", "<tip 2>", "<tip 3>"]
}
Each day must have exactly 3 activities (morning, afternoon, evening).
Make recommendations specific and real (actual place names).`,
      },
      {
        role: "user",
        content: `Destination: ${destination}
Duration: ${days} day${days > 1 ? "s" : ""}
Budget: ${budgetMap[budget] ?? budget}
Travel style: ${styleMap[style] ?? style}
${notes ? `Special requests: ${notes}` : ""}`,
      },
    ],
  });

  const text = completion.choices[0]?.message?.content ?? "{}";
  return JSON.parse(text) as TripItinerary;
}
