import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { ShootingStars } from "@/app/components/ui/shooting-stars";
import { StarsBackground } from "@/app/components/ui/stars-background";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SkillSnap",
  description: "An AI-powered platform for preparing for mock interviews",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
       className={`${monaSans.className} antialiased`}
      >
        <div className="fixed inset-0 -z-10 w-screen h-screen bg-black overflow-hidden">
          <ShootingStars/>
          <StarsBackground/>
        </div>
        {children}
      </body>
    </html>
  );
}
