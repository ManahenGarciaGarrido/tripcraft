# TripCraft — AI Travel Planner

Describe tu viaje en 30 segundos y obtén un itinerario completo día a día con actividades reales, restaurantes, presupuesto estimado y consejos insider.

**Stack:** Next.js 16 · TypeScript · Groq AI (Llama 3.3 70B) · Framer Motion

## Features

- 🗺️ **Itinerario día a día** — Mañana, tarde y noche para cada día del viaje
- 💰 **Presupuesto detallado** — Coste estimado por actividad y total del viaje
- 🍽️ **Restaurantes recomendados** — Un local por día con descripción y precio
- 💡 **Consejos insider** — Tips que no salen en las guías turísticas
- 🎯 **Personalizable** — Aventura, cultura, relax, gastronomía o mix

## Quick Start

```bash
git clone https://github.com/tu-usuario/tripcraft.git
cd tripcraft
npm install
cp .env.example .env.local
# Añade tu GROQ_API_KEY en .env.local
npm run dev
```

## Environment Variables

```env
GROQ_API_KEY=gsk_...
```

Obtén tu key gratuita en [console.groq.com](https://console.groq.com).

## Deploy

```bash
npm run build
```

1. Push a GitHub
2. Importa en [vercel.com](https://vercel.com)
3. Añade `GROQ_API_KEY` en Environment Variables
4. Deploy 🚀

## License

MIT
