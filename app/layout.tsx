import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "МангалЛавка — доставка шашлыка",
  description: "Закажите лучшие кавказские шашлыки с доставкой по городу за 45 минут.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
