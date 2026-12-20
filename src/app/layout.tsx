import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Виталий - портфолио",
  description: "Портфолио",
  openGraph: {
    title: "Виталий - портфолио",
    description: "Портфолио",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
