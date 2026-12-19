import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Виталий - все обо мне",
  description: "Обо мне",
  openGraph: {
    title: "Виталий - обо мне",
    description: "Обо мне",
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
