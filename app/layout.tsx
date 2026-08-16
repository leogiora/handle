import type { Metadata } from "next";
import { Anton, Inter, Permanent_Marker } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/smooth-scroll";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  weight: "400",
  variable: "--font-permanent-marker",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HANDLE — Estúdio digital",
  description:
    "Estúdio digital independente: landing pages, frontend, backend, UI/UX, edição de vídeo, captação e marketing. Design, código e imagem com acabamento de estúdio.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${anton.variable} ${permanentMarker.variable} ${inter.variable} antialiased`}
    >
      <body>
        <div className="atmos" aria-hidden="true">
          <span className="atmos__light" />
        </div>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
