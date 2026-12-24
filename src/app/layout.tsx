import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://francisco-junior-portfolio.vercel.app"),
  title: "Francisco Junior — Full-Stack Software Engineer | Portfólio",
  description:
    "Portfólio oficial de Francisco Junior (junior007x9). 57 projetos publicados na Vercel e 36 repositórios públicos no GitHub: SaaS multi-tenant, plataformas 3D, marketplaces, apps mobile e GovTech.",
  keywords: [
    "Francisco Junior",
    "junior007x9",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React Native",
    "Turso",
    "Drizzle ORM",
    "Vercel",
    "Portfólio",
  ],
  openGraph: {
    title: "Francisco Junior — Full-Stack Software Engineer",
    description:
      "SaaS multi-tenant, plataformas 3D, marketplaces com domínio próprio, apps mobile e sistemas GovTech em produção.",
    url: "https://francisco-junior-portfolio.vercel.app",
    siteName: "Francisco Junior — Portfólio",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Francisco Junior — Full-Stack Software Engineer",
    description:
      "SaaS multi-tenant, plataformas 3D, marketplaces com domínio próprio, apps mobile e sistemas GovTech em produção.",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('fj-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--accent)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
