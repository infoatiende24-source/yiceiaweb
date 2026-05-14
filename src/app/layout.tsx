import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant" });

export const metadata: Metadata = {
  title: "Yiceia · Libertad Molina | Artesana del alma",
  description: "Tarot, guía y procesos para volver a tu verdad. Web premium para marca espiritual Yiceia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body className={`${inter.variable} ${cormorant.variable} noise font-sans`}>{children}</body></html>;
}
