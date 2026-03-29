import type { Metadata } from "next";

import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";

import "./globals.css";

export const metadata: Metadata = {
  title: "Terminal Freight AI",
  description: "Cinematic AI logistics scrollytelling built with Next.js and Framer Motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
