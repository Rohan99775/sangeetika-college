import type { Metadata } from "next";
import {
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-devanagari",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "संगीतिका संगीत महाविद्यालय, सीहोर | Sangeetika Sangeet Mahavidyalaya, Sehore",
    template: "%s | Sangeetika Sangeet Mahavidyalaya, Sehore",
  },
  description:
    "Est. 1980 • Affiliated to Raja Mansingh Tomar Music & Arts University, Gwalior (AISHE: C-29475). Classical Vocal, Tabla, Kathak Dance & Instrumental education in Sehore, Madhya Pradesh.",
  keywords: [
    "Sangeetika Sangeet Mahavidyalaya Sehore",
    "संगीतिका संगीत महाविद्यालय सीहोर",
    "RMTU Gwalior affiliated music college",
    "Classical Vocal Tabla Kathak Sehore",
    "BPA MA Music Sehore Madhya Pradesh",
    "AISHE C-29475",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      data-lang="hi"
      className={`${notoSerifDevanagari.variable} ${playfairDisplay.variable} ${notoSansDevanagari.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FDFBF7] text-[#1E1B18]">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
