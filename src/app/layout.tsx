import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampaignForge",
  description: "Mobile-first landing page and telecom subscription campaign builder."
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
