import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Lumivox — Multilingual AI Voice Agents",
  description: "Enterprise-grade AI voice agents that qualify leads, schedule appointments, and sync with your CRM 24/7.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body id="lumivox-root">
        {children}
      </body>
    </html>
  );
}
