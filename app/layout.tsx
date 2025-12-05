import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "STOXS // SYSTEM",
  description: "Advanced Market Intelligence & Prediction System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(spaceMono.className, "min-h-screen bg-background antialiased overflow-x-hidden selection:bg-primary selection:text-black")}>
        {children}
      </body>
    </html>
  );
}
