import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SirahMap PGSD - Peta Interaktif Sirah Nabawiyah",
  description:
    "Aplikasi edukatif berbasis peta interaktif dan linimasa kronologis untuk memperkuat penguasaan kompetensi sejarah Islam bagi mahasiswa PGSD.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
