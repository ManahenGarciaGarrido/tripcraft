"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Compass, MapPin, Clock, Utensils,
  Sun, Moon, Lightbulb, RotateCcw,
  ChevronRight, ChevronLeft, Loader2, Copy, Check, Calendar,
} from "lucide-react";
import type { TripItinerary } from "@/types";

// Simple time config without Sunset/Sunrise to avoid icon issues
const TIME_LABELS: Record<string, string>  = { morning: "Mañana", afternoon: "Tarde", evening: "Noche" };
const TIME_COLORS: Record<string, string>  = { morning: "#f59e0b", afternoon: "#06b6d4", evening: "#7c3aed" };
const TIME_BG: Record<string, string>      = { morning: "#1f1208", afternoon: "#071520", evening: "#130a20" };
const TIME_EMOJI: Record<string, string>   = { morning: "🌅", afternoon: "☀️", evening: "🌙" };

export default function ResultsPage() {
  const router = useRouter();
  const [itinerary, setItinerary] = useState<TripItinerary | null>(null);
  const [activeDay, setActiveDay] = useState(0);
  const [copied, setCopied] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("tripcraft_itinerary");
      if (!raw) { router.replace("/"); return; }
      const parsed = JSON.parse(raw) as TripItinerary;
      // Defensive check: ensure days array exists
      if (!parsed || !Array.isArray(parsed.days) || parsed.days.length === 0) {
        setLoadError("El itinerario generado no tiene el formato esperado. Por favor, inténtalo de nuevo.");
        return;
      }
      setItinerary(parsed);
    } catch {
      setLoadError("Error al cargar el itinerario. Por favor, vuelve atrás.");
    }
  }, [router]);

  const handleCopy = () => {
    if (!itinerary) return;
    const text = itinerary.days.map((d) =>
      `DÍA ${d.day}: ${d.title ?? ""}\n` +
      (d.activities ?? []).map((a) =>
        `  [${(a.time ?? "").toUpperCase()}] ${a.activity ?? ""}\n  ${a.description ?? ""}\n  Coste: ${a.estimated_cost ?? ""}${a.tip ? `\n  💡 ${a.tip}` : ""}`
      ).join("\n") +
      `\n  🍽 ${d.restaurant_recommendation ?? ""}\n  💰 ${d.daily_budget_estimate ?? ""}`
    ).join("\n\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Loading state
  if (!itinerary && !loadError) return (
    <div style={{ minHeight: "100vh", background: "#04080f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <Loader2 size={32} color="#06b6d4" style={{ animation: "spin 1s linear infinite" }} />
      <p style={{ color: "#4a6a90", fontSize: 14 }}>Cargando tu itinerario…</p>
      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  // Error state
  if (loadError) return (
    <div style={{ minHeight: "100vh", background: "#04080f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 24 }}>
      <p style={{ color: "#ef4444", fontSize: 15, textAlign: "center", maxWidth: 400 }}>{loadError}</p>
      <button
        onClick={() => { sessionStorage.removeItem("tripcraft_itinerary"); router.push("/"); }}
        style={{ padding: "10px 24px", borderRadius: 9, border: "none", background: "linear-gradient(135deg,#06b6d4,#3b82f6)", color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
      >
        Volver al inicio
      </button>
    </div>
  );

  const data = itinerary!;
  const days = data.days ?? [];
  const day = days[activeDay];
  const activities = day?.activities ?? [];

  return (
    <div style={{ backgroundColor: "#04080f", minHeight: "100vh", color: "#e2eef8" }}>
      {/* NAV */}
      <nav style={{ borderBottom: "1px solid #162240", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "rgba(4,8,15,0.92)", backdropFilter: "blur(12px)", zIndex: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 26, height: 26, borderRadius: 7, background: "linear-gradient(135deg,#06b6d4,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Compass size={13} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15 }}>TripCraft</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={handleCopy}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, border: "1px solid #1e3058", background: "transparent", color: "#4a6a90", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
          >
            {copied ? <><Check size={12} color="#06b6d4" /> Copiado</> : <><Copy size={12} /> Exportar</>}
          </button>
          <button
            onClick={() => { sessionStorage.removeItem("tripcraft_itinerary"); router.push("/"); }}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, border: "1px solid #1e3058", background: "transparent", color: "#4a6a90", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
          >
            <RotateCcw size={12} /> Nuevo viaje
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 60px" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <MapPin size={16} color="#06b6d4" />
              <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px", margin: 0 }}>{data.destination ?? "Tu viaje"}</h1>
            </div>
            <p style={{ fontSize: 14, color: "#4a6a90", margin: 0, maxWidth: 500 }}>{data.overview ?? ""}</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#06b6d4" }}>{data.total_days ?? days.length}</div>
              <div style={{ fontSize: 10, color: "#4a6a90" }}>días</div>
            </div>
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 10, padding: "10px 14px", textAlign: "center", minWidth: 100 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#10b981" }}>{data.total_budget_estimate ?? "—"}</div>
              <div style={{ fontSize: 10, color: "#4a6a90" }}>presupuesto total</div>
            </div>
          </div>
        </div>

        {/* Day tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
          {days.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              style={{ flexShrink: 0, padding: "8px 18px", borderRadius: 100, border: `1px solid ${activeDay === i ? "#06b6d4" : "#162240"}`, background: activeDay === i ? "rgba(6,182,212,0.12)" : "transparent", color: activeDay === i ? "#06b6d4" : "#4a6a90", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
            >
              Día {d.day ?? i + 1}
            </button>
          ))}
        </div>

        {/* Day content */}
        {day && (
          <div>
            {/* Day header */}
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 14, padding: "18px 22px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#06b6d4", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>
                  <Calendar size={10} style={{ display: "inline", marginRight: 4 }} />Día {day.day ?? activeDay + 1}
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, letterSpacing: "-0.3px" }}>{day.title ?? `Día ${activeDay + 1}`}</h2>
              </div>
              {day.daily_budget_estimate && (
                <div style={{ fontSize: 13, fontWeight: 700, color: "#10b981", background: "rgba(16,185,129,0.1)", padding: "6px 14px", borderRadius: 100, border: "1px solid rgba(16,185,129,0.2)" }}>
                  {day.daily_budget_estimate}
                </div>
              )}
            </div>

            {/* Activities */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
              {activities.map((activity, i) => {
                const timeKey = activity.time ?? "morning";
                const color = TIME_COLORS[timeKey] ?? "#06b6d4";
                const bg = TIME_BG[timeKey] ?? "#071520";
                const label = TIME_LABELS[timeKey] ?? timeKey;
                const emoji = TIME_EMOJI[timeKey] ?? "🕐";
                return (
                  <div key={i} style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 20, display: "flex", gap: 16 }}>
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 42, height: 42, borderRadius: 10, background: bg, border: `1px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                        {emoji}
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 700, color, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5, gap: 10, flexWrap: "wrap" }}>
                        <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: "#e2eef8" }}>{activity.activity ?? ""}</h3>
                        {activity.estimated_cost && (
                          <span style={{ fontSize: 12, fontWeight: 600, color: "#06b6d4", background: "rgba(6,182,212,0.1)", padding: "3px 10px", borderRadius: 100, flexShrink: 0 }}>
                            {activity.estimated_cost}
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: 13, color: "#7a9ab8", lineHeight: 1.5, margin: 0, marginBottom: activity.tip ? 8 : 0 }}>{activity.description ?? ""}</p>
                      {activity.tip && (
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 6, background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 7, padding: "7px 10px", marginTop: 8 }}>
                          <Lightbulb size={12} color="#f59e0b" style={{ marginTop: 1, flexShrink: 0 }} />
                          <p style={{ fontSize: 12, color: "#c8a860", margin: 0, lineHeight: 1.4 }}>{activity.tip}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Restaurant */}
            {day.restaurant_recommendation && (
              <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 18, marginBottom: 16, display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: 9, background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Utensils size={16} color="#f59e0b" />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", marginBottom: 4 }}>DÓNDE COMER</div>
                  <p style={{ fontSize: 13, color: "#c8a860", lineHeight: 1.5, margin: 0 }}>{day.restaurant_recommendation}</p>
                </div>
              </div>
            )}

            {/* Day nav */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                onClick={() => setActiveDay((p) => Math.max(0, p - 1))}
                disabled={activeDay === 0}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", borderRadius: 9, border: "1px solid #162240", background: "transparent", color: activeDay === 0 ? "#2a3a50" : "#4a6a90", fontSize: 13, fontWeight: 600, cursor: activeDay === 0 ? "not-allowed" : "pointer" }}
              >
                <ChevronLeft size={14} /> Día anterior
              </button>
              <span style={{ fontSize: 12, color: "#4a6a90" }}>{activeDay + 1} / {days.length}</span>
              <button
                onClick={() => setActiveDay((p) => Math.min(days.length - 1, p + 1))}
                disabled={activeDay === days.length - 1}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", borderRadius: 9, border: "none", background: activeDay === days.length - 1 ? "#1e3058" : "linear-gradient(135deg,#06b6d4,#3b82f6)", color: "white", fontSize: 13, fontWeight: 700, cursor: activeDay === days.length - 1 ? "not-allowed" : "pointer" }}
              >
                Siguiente día <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Tips + Budget */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 28 }}>
          <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#06b6d4", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <Lightbulb size={13} /> Consejos esenciales
            </div>
            {(data.essential_tips ?? []).map((tip, i) => (
              <p key={i} style={{ fontSize: 13, color: "#7a9ab8", marginBottom: 6, lineHeight: 1.4 }}>• {tip}</p>
            ))}
          </div>
          <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#10b981", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <Clock size={13} /> Mejor época para ir
            </div>
            <p style={{ fontSize: 13, color: "#7a9ab8", lineHeight: 1.5, margin: 0 }}>{data.best_time_to_visit ?? "—"}</p>
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#4a6a90", marginBottom: 6 }}>Presupuesto total estimado</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#10b981" }}>{data.total_budget_estimate ?? "—"}</div>
              <div style={{ fontSize: 11, color: "#4a6a90" }}>por persona</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
