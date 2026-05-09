export type BudgetLevel = "low" | "medium" | "high";
export type TravelStyle = "adventure" | "culture" | "relaxing" | "food" | "mix";

export interface DayActivity {
  time: "morning" | "afternoon" | "evening";
  activity: string;
  description: string;
  estimated_cost: string;
  tip?: string;
}

export interface DayPlan {
  day: number;
  title: string;
  activities: DayActivity[];
  restaurant_recommendation: string;
  daily_budget_estimate: string;
}

export interface TripItinerary {
  destination: string;
  total_days: number;
  overview: string;
  days: DayPlan[];
  total_budget_estimate: string;
  best_time_to_visit: string;
  essential_tips: string[];
}

export interface TripRequest {
  destination: string;
  days: number;
  budget: BudgetLevel;
  style: TravelStyle;
  notes?: string;
}
