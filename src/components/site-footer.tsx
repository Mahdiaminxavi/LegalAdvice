import Link from "next/link";
import { Scale } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link href="/" className="brand">
            <span className="brand-symbol"><Scale size={23} /></span>
            <span className="brand-copy">
              <strong>Legal<span>Advice</span></strong>
              <small>LAW · BUSINESS · JUSTICE</small>
            </span>
          </Link>
          <p>
            বাংলাদেশের আইন ও ব্যবসায়িক তথ্যকে সহজবোধ্য, সুসংগঠিত ও
            ব্যবহারবান্ধবভাবে উপস্থাপনের একটি স্বাধীন উদ্যোগ।
          </p>
        </div>
        <div>
          <h4>আইনি বিভাগ</h4>
          <Link href="/practice-areas">প্র্যাকটিস এরিয়া</Link>
          <Link href="/business">ব্যবসায়িক সেবা</Link>
          <Link href="/licences">লাইসেন্স ও অনুমোদন</Link>
        </div>
        <div>
          <h4>জ্ঞানভান্ডার</h4>
          <Link href="/resources">আইন ও বিধিমালা</Link>
          <Link href="/resources">বিচারিক সিদ্ধান্ত</Link>
          <Link href="/resources">আইনি গাইড</Link>
        </div>
        <div>
          <h4>LegalAdvice</h4>
          <Link href="/about">আমাদের সম্পর্কে</Link>
          <Link href="/contact">যোগাযোগ</Link>
          <Link href="/privacy">গোপনীয়তা নীতি</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} LegalAdvice. All rights reserved.</span>
        <span>ওয়েবসাইটের তথ্য আইনজীবীর পরামর্শের বিকল্প নয়।</span>
      </div>
    </footer>
  );
}
