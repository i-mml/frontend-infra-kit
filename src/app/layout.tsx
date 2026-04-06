import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/shared/lib/providers";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Frontend Infrastructure Toolkit",
  description: "Production-grade frontend infrastructure for scalable dashboards.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.className}>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
