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

// draw under the notch/home indicator; header and footer pad themselves with safe-area insets
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f3f3f1",
};

const title = "Handle | Edição, motion e design em Florianópolis";
const description =
  "Você grava. A gente finaliza. Agência de edição, motion e design em Florianópolis. Diagnóstico gratuito do seu perfil + 3 roteiros prontos para o seu nicho.";

export const metadata: Metadata = {
  metadataBase: new URL("https://handle-filmes.vercel.app"),
  title,
  description,
  openGraph: { title, description, locale: "pt_BR", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

// before the first paint: the opening runs once per visit, on the home page, unless the visitor
// asked for less motion or followed a link to a section
const antes = `try{var d=document.documentElement,s=sessionStorage;if(location.pathname==="/"&&!location.hash&&!s.abriu&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.abre="";s.abriu=1}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${display.variable} ${geist.variable} ${mono.variable} antialiased`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: antes }} />
        {/* The page scrolls inside this box, not the document: iOS 26 draws scrolled document
            content under its translucent status bar, which nothing on the page can cover. */}
        <div id="scroller">
          <div>{children}</div>
        </div>
      </body>
    </html>
  );
}
