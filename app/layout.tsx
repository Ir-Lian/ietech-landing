import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IE TECH IT SDN BHD | IT Solutions",
  description: "Professional IT Solutions for Tenaga Nasional Bhd and M&E Contractors. Network infrastructure, system integration, CCTV, BMS, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
