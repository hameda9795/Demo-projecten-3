import type { Metadata } from "next";
import "./globals.css";
import { FloatingNav } from "@/components/layout/floating-nav";
import { FloatingCTA } from "@/components/layout/floating-cta";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  robots: "noindex",
  title: "VakantieHuizen Pro - Uw woning, onze zorg, tevreden gasten",
  description: "Professioneel beheer van uw vakantiewoning of B&B in Nederland. Verdien meer met minder zorgen.",
  keywords: "vakantiewoning, verhuur, Airbnb beheer, B&B, Amsterdam, Utrecht, vakantiehuis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased">
        <div className="bg-cream lg:pt-[72px]">
          <p id="demo-notice" className="py-4 px-4 sm:px-6 lg:px-8 text-sm sm:text-base sm:text-center font-medium leading-relaxed bg-charcoal text-white">
            Dit is een demowebsite van TechSolutionsUtrecht. VakantieHuizen Pro is hier een voorbeeldnaam. Alle gegevens over dit bedrijf zijn verzonnen. Deze website hoort niet bij een echt bedrijf met die naam.
          </p>
        </div>
        <FloatingNav />
        {children}
        <FloatingCTA />
        <Footer />
      </body>
    </html>
  );
}
