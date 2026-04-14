import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LT+ Racing | Coach Kenny Meyer",
  description:
    "Triathlon coaching and team community led by Coach Kenny Meyer. Join LT+ Racing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}