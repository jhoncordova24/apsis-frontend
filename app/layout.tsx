import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/ui/SmoothScroll";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import QuoteModal from "@/components/ui/QuoteModal";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Solo se usa en los mockups de código, más abajo: no compite con la carga inicial
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

export const metadata: Metadata = {
  title: "APSIS",
  description:
    "Estudio de desarrollo de software de alto impacto. Web full-stack, móvil, sistemas a medida, cloud e IA.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="grain" suppressHydrationWarning>
        <SmoothScroll>{children}</SmoothScroll>
        <WhatsAppFloat />
        <QuoteModal />
      </body>
    </html>
  );
}
