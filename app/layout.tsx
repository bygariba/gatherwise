import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gatherwise",
  description:
    "A premium AI-assisted event-led growth workspace for strategy, design, execution, and reporting."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
