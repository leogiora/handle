import type { Metadata, Viewport } from "next";
import { Funnel_Display, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Funnel_Display({
  variable: "--font-funnel",
  subsets: ["latin"],
});
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
// only the receipt uses it, at the end of the page
const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

// draw under the notch/home indicator; hero, bar and footer pad themselves with safe-area insets
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#0b0a07",
};

const title = "Handle | Você grava. A gente finaliza.";
const description =
  "Edição, motion e design para quem já aparece na câmera. Diagnóstico gratuito do seu perfil + 3 roteiros prontos para o seu nicho. Florianópolis.";

export const metadata: Metadata = {
  metadataBase: new URL("https://handle-filmes.vercel.app"),
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${geist.variable} ${mono.variable} antialiased`}
    >
      <body>
        {/* The page scrolls inside this box, not the document: iOS 26 draws scrolled document
            content under its translucent status bar, which nothing on the page can cover. */}
        <div id="scroller" className="relative h-dvh overflow-y-auto">
          <div>{children}</div>
        </div>
      </body>
    </html>
  );
}
