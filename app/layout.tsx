import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TripCraft — AI Travel Planner",
  description: "Genera itinerarios de viaje personalizados con IA. Destino, días, presupuesto y estilo — listo en segundos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
