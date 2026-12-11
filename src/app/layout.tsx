import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Yakup Durmuş | Bilişim Sistemleri Mühendisliği & Yazılım Geliştirici",
    template: "%s | Yakup Durmuş",
  },
  description:
    "Yakup Durmuş'un kişisel CV ve portfolyo web sitesi. Web ve masaüstü yazılım geliştirme, OOP, Supabase, C#, Windows Forms, Logo ERP ve lojistik/otomasyon projeleri.",
  keywords: [
    "Yakup Durmuş",
    "Bilişim Sistemleri Mühendisliği",
    "Yazılım Geliştirici",
    "Muğla Sıtkı Koçman Üniversitesi",
    "C#",
    "Windows Forms",
    "OOP",
    "Supabase",
    "Next.js",
    "Logo ERP",
    "Portfolyo",
    "CV",
  ],
  authors: [{ name: "Yakup Durmuş" }],
  creator: "Yakup Durmuş",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    title: "Yakup Durmuş | Bilişim Sistemleri Mühendisliği & Yazılım Geliştirici",
    description:
      "Web ve masaüstü yazılım geliştirme, nesne yönelimli programlama (OOP) ve lojistik/otomasyon sistemleri üzerine projeler üreten bir mühendislik öğrencisi.",
    siteName: "Yakup Durmuş Portfolyo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yakup Durmuş | Yazılım Geliştirici Portfolyo",
    description:
      "Bilişim Sistemleri Mühendisliği öğrencisi Yakup Durmuş'un projeleri, teknik yetenekleri ve topluluk etkinlikleri.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#090B10" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F7F6F2] font-sans text-[#0F172A] antialiased selection:bg-[#9F1239]/20 selection:text-[#881337] dark:bg-[#090B10] dark:text-[#F8FAFC] dark:selection:bg-[#38BDF8]/20 dark:selection:text-[#38BDF8]">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
