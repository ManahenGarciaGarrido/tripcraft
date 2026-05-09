"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Compass, MapPin, Wallet, Clock, Utensils, Sun, Sunset,
  Moon, Lightbulb, RotateCcw, ChevronRight, ChevronLeft,
  Loader2, Copy, Check, Calendar,
} from "lucide-react";
import type { TripItinerary, DayActivity } from "@/types";

const TIME_CONFIG: Record<DayActivity["time"], { label: string; icon: typeof Sun; color: string; bg: string }> = {
  morning:   { label: "Mañana",  icon: Sun,    color: "#f59e0b", bg: "#1f1208" },
  afternoon: { label: "Tarde",   icon: Sunset, color: "#06b6d4", bg: "#071520" },
  evening:   { label: "Noche",   icon: Moon,   color: "#7c3aed", bg: "#130a20" },
};

export default function ResultsPage() {
  const router = useRouter();
  const [itinerary, setItinerary] = useState<TripItinerary | null>(null);
  const [activeDay, setActiveDay] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("tripcraft_itinerary");
    if (!raw) { router.replace("/"); return; }
    setItinerary(JSON.parse(raw) as TripItinerary);
  }, [router]);

  if (!itinerary) return (
    <div style={{ minHeight: "100vh", background: "#04080f", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Loader2 size={32} color="#06b6d4" style={{ animation: "spin 1s linear infinite" }} />
      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  const day = itinerary.days[activeDay];

  const exportText = itinerary.days.map((d) =>
    `DÍA ${d.day}: ${d.title}\n` +
    d.activities.map((a) => `  [${a.time.toUpperCase()}] ${a.activity}\n  ${a.description}\n  Coste: ${a.estimated_cost}${a.tip ? `\n  💡 ${a.tip}` : ""}`).join("\n") +
    `\n  🍽 ${d.restaurant_recommendation}\n  💰 ${d.daily_budget_estimate}`
  ).join("\n\n");

  const handleCopy = () => {
    navigator.clipboard.writeText(exportText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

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
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <MapPin size={16} color="#06b6d4" />
                <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px", margin: 0 }}>{itinerary.destination}</h1>
              </div>
              <p style={{ fontSize: 14, color: "#4a6a90", margin: 0 }}>{itinerary.overview}</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexShrink: 0, marginLeft: 20 }}>
              <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#06b6d4" }}>{itinerary.total_days}</div>
                <div style={{ fontSize: 10, color: "#4a6a90" }}>días</div>
              </div>
              <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 10, padding: "10px 14px", textAlign: "center", minWidth: 90 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#10b981" }}>{itinerary.total_budget_estimate}</div>
                <div style={{ fontSize: 10, color: "#4a6a90" }}>presupuesto total</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Day tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
          {itinerary.days.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              style={{ flexShrink: 0, padding: "8px 18px", borderRadius: 100, border: `1px solid ${activeDay === i ? "#06b6d4" : "#162240"}`, background: activeDay === i ? "rgba(6,182,212,0.12)" : "transparent", color: activeDay === i ? "#06b6d4" : "#4a6a90", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}
            >
              Día {d.day}
            </button>
          ))}
        </div>

        {/* Day content */}
        {day && (
          <motion.div key={activeDay} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

            {/* Day header */}
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 14, padding: "18px 22px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#06b6d4", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>
                  <Calendar size={10} style={{ display: "inline", marginRight: 4 }} />Día {day.day}
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, letterSpacing: "-0.3px" }}>{day.title}</h2>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#10b981", background: "rgba(16,185,129,0.1)", padding: "6px 14px", borderRadius: 100, border: "1px solid rgba(16,185,129,0.2)" }}>
                {day.daily_budget_estimate}
              </div>
            </div>

            {/* Activities */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
              {day.activities.map((activity, i) => {
                const conf = TIME_CONFIG[activity.time];
                return (
                  <div key={i} style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 20, display: "flex", gap: 16 }}>
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: conf.bg, border: `1px solid ${conf.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <conf.icon size={18} color={conf.color} />
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 700, color: conf.color, textTransform: "uppercase", letterSpacing: 0.5 }}>{conf.label}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
                        <h3 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: "#e2eef8" }}>{activity.activity}</h3>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#06b6d4", background: "rgba(6,182,212,0.1)", padding: "3px 10px", borderRadius: 100, flexShrink: 0, marginLeft: 10 }}>
                          {activity.estimated_cost}
                        </span>
                      </div>
                      <p style={{ fontSize: 13, color: "#7a9ab8", lineHeight: 1.5, margin: 0, marginBottom: activity.tip ? 8 : 0 }}>{activity.description}</p>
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
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 18, marginBottom: 16, display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 9, background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Utensils size={16} color="#f59e0b" />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", marginBottom: 4 }}>DÓNDE COMER</div>
                <p style={{ fontSize: 13, color: "#c8a860", lineHeight: 1.5, margin: 0 }}>{day.restaurant_recommendation}</p>
              </div>
            </div>

            {/* Day navigation */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                onClick={() => setActiveDay((p) => Math.max(0, p - 1))}
                disabled={activeDay === 0}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", borderRadius: 9, border: "1px solid #162240", background: "transparent", color: activeDay === 0 ? "#2a3a50" : "#4a6a90", fontSize: 13, fontWeight: 600, cursor: activeDay === 0 ? "not-allowed" : "pointer" }}
              >
                <ChevronLeft size={14} /> Día anterior
              </button>
              <span style={{ fontSize: 12, color: "#4a6a90" }}>{activeDay + 1} / {itinerary.days.length}</span>
              <button
                onClick={() => setActiveDay((p) => Math.min(itinerary.days.length - 1, p + 1))}
                disabled={activeDay === itinerary.days.length - 1}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", borderRadius: 9, border: "none", background: activeDay === itinerary.days.length - 1 ? "#1e3058" : "linear-gradient(135deg,#06b6d4,#3b82f6)", color: "white", fontSize: 13, fontWeight: 700, cursor: activeDay === itinerary.days.length - 1 ? "not-allowed" : "pointer" }}
              >
                Siguiente día <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        )}

        {/* Essential tips + best time */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 28 }}>
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#06b6d4", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                <Lightbulb size={13} /> Consejos esenciales
              </div>
              {itinerary.essential_tips.map((tip, i) => (
                <p key={i} style={{ fontSize: 13, color: "#7a9ab8", marginBottom: 6, lineHeight: 1.4 }}>• {tip}</p>
              ))}
            </div>
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 13, padding: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#10b981", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                <Clock size={13} /> Mejor época para ir
              </div>
              <p style={{ fontSize: 13, color: "#7a9ab8", lineHeight: 1.5, margin: 0 }}>{itinerary.best_time_to_visit}</p>
              <div style={{ marginTop: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#4a6a90", marginBottom: 6 }}>Presupuesto total estimado</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#10b981" }}>{itinerary.total_budget_estimate}</div>
                <div style={{ fontSize: 11, color: "#4a6a90" }}>por persona</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
