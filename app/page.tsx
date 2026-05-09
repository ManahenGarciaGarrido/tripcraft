"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Compass, MapPin, Calendar, Wallet, Sparkles,
  ArrowRight, Loader2, Zap, Utensils, Camera, Mountain,
} from "lucide-react";

const STYLES = [
  { value: "adventure", label: "Aventura", icon: Mountain, color: "#10b981" },
  { value: "culture",   label: "Cultura",  icon: Camera,   color: "#7c3aed" },
  { value: "relaxing",  label: "Relax",    icon: Sparkles, color: "#06b6d4" },
  { value: "food",      label: "Gastronomía", icon: Utensils, color: "#f59e0b" },
  { value: "mix",       label: "De todo",  icon: Compass,  color: "#3b82f6" },
];

const BUDGETS = [
  { value: "low",    label: "Económico",   desc: "Hostels, street food" },
  { value: "medium", label: "Moderado",    desc: "Hoteles 3★, restaurantes" },
  { value: "high",   label: "Premium",     desc: "Hoteles 5★, experiencias VIP" },
];

const features = [
  { icon: MapPin,    title: "Actividades reales", description: "Nombres de lugares concretos, no genéricos. Mañana, tarde y noche cada día.",   color: "#06b6d4" },
  { icon: Wallet,    title: "Presupuesto detallado", description: "Coste estimado por actividad y presupuesto diario para que no haya sorpresas.", color: "#10b981" },
  { icon: Utensils,  title: "Dónde comer",       description: "Un restaurante recomendado por día con descripción y rango de precios.",          color: "#f59e0b" },
  { icon: Sparkles,  title: "Consejos insider",  description: "Tips locales para cada actividad que no encuentras fácilmente en Google.",         color: "#7c3aed" },
];

export default function TripCraftPage() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [days, setDays]               = useState(5);
  const [budget, setBudget]           = useState("medium");
  const [style, setStyle]             = useState("mix");
  const [notes, setNotes]             = useState("");
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) { setError("Escribe tu destino para continuar."); return; }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, days, budget, style, notes }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error ?? "Error al generar el itinerario");
      sessionStorage.setItem("tripcraft_itinerary", JSON.stringify(data));
      router.push("/results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al generar el itinerario");
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#04080f", minHeight: "100vh", color: "#e2eef8" }}>
      {/* NAV */}
      <nav style={{ borderBottom: "1px solid #162240", padding: "0 24px", height: 58, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "rgba(4,8,15,0.9)", backdropFilter: "blur(12px)", zIndex: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#06b6d4,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Compass size={14} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 16 }}>TripCraft</span>
        </div>
        <div style={{ fontSize: 13, color: "#4a6a90" }}>Powered by Groq AI</div>
      </nav>

      {/* HERO */}
      <section className="hero-grid" style={{ padding: "72px 24px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>

          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.25)", borderRadius: 100, padding: "6px 16px", marginBottom: 24, fontSize: 13, color: "#06b6d4" }}>
              <Zap size={14} /> Tu planificador de viajes con IA
            </div>
            <h1 style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 20, letterSpacing: "-1.5px" }}>
              Planifica tu viaje en{" "}
              <span className="gradient-text">30 segundos</span>
            </h1>
            <p style={{ fontSize: 16, color: "#4a6a90", lineHeight: 1.65, marginBottom: 36 }}>
              Dinos a dónde quieres ir, cuántos días tienes y qué tipo de viajero eres. La IA genera un itinerario completo día a día con actividades reales, restaurantes y presupuesto estimado.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {features.map((f) => (
                <div key={f.title} className="glow-card" style={{ padding: 16 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: `${f.color}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                    <f.icon size={16} color={f.color} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{f.title}</div>
                  <div style={{ fontSize: 12, color: "#4a6a90", lineHeight: 1.5 }}>{f.description}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
            <div style={{ background: "#080f1a", border: "1px solid #162240", borderRadius: 18, padding: 28 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Planifica tu viaje</h2>
              <p style={{ fontSize: 13, color: "#4a6a90", marginBottom: 24 }}>Sin registro · Gratis · Itinerario en 30 segundos</p>

              <form onSubmit={handleSubmit}>
                {/* Destination */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4a6a90", display: "block", marginBottom: 6 }}>
                    <MapPin size={11} style={{ display: "inline", marginRight: 4 }} />Destino *
                  </label>
                  <input
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Tokio, Japón · París · Nueva York · Cualquier lugar…"
                    style={{ width: "100%", background: "#0f1828", border: "1px solid #1e3058", borderRadius: 9, padding: "11px 14px", color: "#e2eef8", fontSize: 14, outline: "none" }}
                  />
                </div>

                {/* Days slider */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4a6a90", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <span><Calendar size={11} style={{ display: "inline", marginRight: 4 }} />Duración</span>
                    <span style={{ color: "#06b6d4", fontWeight: 800, fontSize: 14 }}>{days} {days === 1 ? "día" : "días"}</span>
                  </label>
                  <input
                    type="range" min={1} max={14} value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    style={{ width: "100%", accentColor: "#06b6d4" }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#4a6a90", marginTop: 2 }}>
                    <span>1 día</span><span>7 días</span><span>14 días</span>
                  </div>
                </div>

                {/* Budget */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4a6a90", display: "block", marginBottom: 8 }}>
                    <Wallet size={11} style={{ display: "inline", marginRight: 4 }} />Presupuesto
                  </label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                    {BUDGETS.map((b) => (
                      <button
                        key={b.value} type="button"
                        onClick={() => setBudget(b.value)}
                        style={{ padding: "10px 8px", borderRadius: 9, border: `1px solid ${budget === b.value ? "#06b6d4" : "#1e3058"}`, background: budget === b.value ? "rgba(6,182,212,0.1)" : "transparent", color: budget === b.value ? "#06b6d4" : "#4a6a90", cursor: "pointer", textAlign: "center" }}
                      >
                        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 2 }}>{b.label}</div>
                        <div style={{ fontSize: 10, opacity: 0.7 }}>{b.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Style */}
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4a6a90", display: "block", marginBottom: 8 }}>
                    <Compass size={11} style={{ display: "inline", marginRight: 4 }} />Estilo de viaje
                  </label>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {STYLES.map((s) => (
                      <button
                        key={s.value} type="button"
                        onClick={() => setStyle(s.value)}
                        style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 100, border: `1px solid ${style === s.value ? s.color : "#1e3058"}`, background: style === s.value ? `${s.color}18` : "transparent", color: style === s.value ? s.color : "#4a6a90", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                      >
                        <s.icon size={12} />{s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div style={{ marginBottom: 18 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4a6a90", display: "block", marginBottom: 6 }}>Notas adicionales <span style={{ fontWeight: 400 }}>(opcional)</span></label>
                  <input
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Viajo con niños, soy vegetariano, quiero evitar turistas…"
                    style={{ width: "100%", background: "#0f1828", border: "1px solid #1e3058", borderRadius: 9, padding: "10px 14px", color: "#e2eef8", fontSize: 13, outline: "none" }}
                  />
                </div>

                {error && <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>{error}</p>}

                <button
                  type="submit" disabled={loading}
                  style={{ width: "100%", padding: "13px", borderRadius: 10, border: "none", background: loading ? "#1e3058" : "linear-gradient(135deg,#06b6d4,#3b82f6)", color: "white", fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: loading ? "none" : "0 0 30px rgba(6,182,212,0.2)" }}
                >
                  {loading
                    ? <><Loader2 size={16} style={{ animation: "spin 0.8s linear infinite" }} /> Generando itinerario…</>
                    : <><Compass size={16} /> Crear itinerario <ArrowRight size={15} /></>
                  }
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ padding: "20px 24px 80px", background: "#04080f" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "#4a6a90" }}>
            Más de <span style={{ color: "#06b6d4", fontWeight: 700 }}>100+ destinos</span> generados · Sin registro · Resultados en 30 segundos
          </p>
        </div>
      </section>

      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
