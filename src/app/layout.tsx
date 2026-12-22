import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "LegalAdvice | Bangladesh Legal Information",
    template: "%s | LegalAdvice"
  },
  description:
    "Bangladesh-focused legal information, business registration guidance and legal service resources.",
  applicationName: "LegalAdvice"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
