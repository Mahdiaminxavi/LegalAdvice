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
    "বাংলাদেশের আইন, ব্যবসা নিবন্ধন ও প্রয়োজনীয় অনুমোদন সম্পর্কে সহজবোধ্য প্রাথমিক তথ্য ও নির্দেশনা।",
  applicationName: "LegalAdvice"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>
        <a className="skip-link" href="#main-content">মূল কনটেন্টে যান</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
