import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr.Vite | Vegan Dog Food",
  description: "Premium vegan dog food made with 100% plant-based ingredients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-brand-dark">
        {children}
      </body>
    </html>
  );
}
