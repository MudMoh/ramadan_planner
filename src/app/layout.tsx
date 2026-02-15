import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ramadan Planner - Your Spiritual Journey Companion",
  description: "Track prayers, Quran reading, goals, and more during the blessed month of Ramadan",
  keywords: ["Ramadan", "Islam", "Prayer", "Quran", "Goals", "Fasting", "Muslim"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
