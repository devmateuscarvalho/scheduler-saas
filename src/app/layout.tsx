import { CompanyProvider } from "@/contexts/CompanyContext";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SaaS Multi-Tenant",
  description: "Sistema SaaS multi-tenant com Next.js 14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Providers>
          <CompanyProvider>
            {children}
          </CompanyProvider>
        </Providers>
      </body>
    </html>
  );
}
