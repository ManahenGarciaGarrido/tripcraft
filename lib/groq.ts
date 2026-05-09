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
    max_tokens: 8000,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are an expert travel planner. Create a day-by-day itinerary.
Return ONLY valid JSON with this EXACT shape (keep this field order):
{
  "destination": "<city/country>",
  "total_days": <number>,
  "overview": "<2 sentence trip overview>",
  "total_budget_estimate": "<full trip estimate per person e.g. '$2000-3000'>",
  "best_time_to_visit": "<best months + one reason>",
  "essential_tips": ["<tip 1>", "<tip 2>", "<tip 3>"],
  "days": [
    {
      "day": <number>,
      "title": "<catchy day title>",
      "activities": [
        {
          "time": "morning",
          "activity": "<name>",
          "description": "<1 sentence>",
          "estimated_cost": "<e.g. 'Free' or '$20'>",
          "tip": "<one short insider tip>"
        },
        { "time": "afternoon", "activity": "<name>", "description": "<1 sentence>", "estimated_cost": "<cost>", "tip": "<tip>" },
        { "time": "evening",   "activity": "<name>", "description": "<1 sentence>", "estimated_cost": "<cost>", "tip": "<tip>" }
      ],
      "restaurant_recommendation": "<name + 1 sentence why + price range>",
      "daily_budget_estimate": "<e.g. '$150-200 per person'>"
    }
  ]
}
IMPORTANT: Generate ALL ${days} days. Keep descriptions to 1 sentence max to fit all days.
Use real place names. Fill total_budget_estimate, best_time_to_visit and essential_tips ALWAYS.`,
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
  const parsed = JSON.parse(text) as TripItinerary;

  // Fallback: if total_budget_estimate missing, build from daily budgets
  if (!parsed.total_budget_estimate && parsed.days?.length) {
    parsed.total_budget_estimate = `${parsed.days.length} días · ver estimación por día`;
  }
  // Fallback: ensure essential_tips is always an array
  if (!Array.isArray(parsed.essential_tips)) {
    parsed.essential_tips = [];
  }

  return parsed;
}
