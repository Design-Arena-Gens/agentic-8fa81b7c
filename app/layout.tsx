import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deadlock Stats - Competitive Deadlock Statistics",
  description: "Your source for Deadlock esports statistics, match results, team rankings, and player profiles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <nav className="bg-zinc-900 border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-8">
                <Link href="/" className="text-xl font-bold text-orange-500">
                  DEADLOCK STATS
                </Link>
                <div className="hidden md:flex gap-6">
                  <Link href="/matches" className="text-zinc-300 hover:text-white transition-colors">
                    Matches
                  </Link>
                  <Link href="/teams" className="text-zinc-300 hover:text-white transition-colors">
                    Teams
                  </Link>
                  <Link href="/players" className="text-zinc-300 hover:text-white transition-colors">
                    Players
                  </Link>
                  <Link href="/news" className="text-zinc-300 hover:text-white transition-colors">
                    News
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
