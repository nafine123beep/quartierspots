import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link"; // Wichtig: Link importieren

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Quartierspots",
  description: "Finde die besten Orte in deinem Viertel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={inter.className}>

        {/* --- NAVIGATIONSLEISTE --- */}
        <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            {/* Logo: Klick führt zur Startseite */}
            <Link href="/" className="text-xl font-bold tracking-wider hover:text-blue-400 transition-colors">
              QUARTIERSPOTS 📍
            </Link>

            {/* Rechte Seite der Navi */}
            <div className="flex items-center space-x-4 text-sm font-medium">
              <Link href="/" className="hover:text-blue-400 transition-colors">
                Startseite
              </Link>
              <span className="text-gray-600">|</span>

              {/* Hier ist der neue Link zum Formular */}
              <Link
                href="/add"
                className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded transition-colors"
              >
                Spot vorschlagen
              </Link>
            </div>
          </div>
        </nav>

        {/* --- HAUPTINHALT --- */}
        {children}

        {/* --- FOOTER --- */}
        <footer className="bg-slate-100 text-center p-6 text-gray-500 text-sm mt-12">
          &copy; 2025 Quartierspots Projekt
        </footer>

      </body>
    </html>
  );
}