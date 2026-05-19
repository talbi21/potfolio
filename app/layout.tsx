import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Achref Talbi - Ingenieur Mobile Full-Stack",
  description:
    "Portfolio d'Achref Talbi, ingenieur mobile full-stack specialise en Flutter, GetX, Bloc, Node.js, MongoDB, REST APIs et integrations natives.",
  keywords: [
    "Achref Talbi",
    "Ingenieur Mobile Full Stack",
    "Flutter",
    "GetX",
    "Bloc",
    "Node.js",
    "MongoDB",
    "Kotlin",
    "Swift",
    "Tunisia"
  ],
  openGraph: {
    title: "Achref Talbi - Ingenieur Mobile Full-Stack",
    description:
      "Developpeur mobile full-stack specialise en Flutter, backend Node.js et integrations natives.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <body
        className={`${inter.variable} ${orbitron.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
