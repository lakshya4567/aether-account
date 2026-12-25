import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aether Account",
  description: "One identity for your Aether apps."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}