import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Riad — Full-Stack Developer",
  description:
    "Riad · 17-year-old professional full-stack developer from Azerbaijan. STEP IT Academy graduate (diploma with excellence). Premium websites, Telegram automation and 3D web experiences.",
  openGraph: {
    title: "Riad — Full-Stack Developer",
    description:
      "Full-stack developer from Azerbaijan. Websites, Telegram bots, 3D web experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
