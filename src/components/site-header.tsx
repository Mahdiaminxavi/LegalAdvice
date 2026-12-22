"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Scale, Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";

const menus = [
  {
    label: "প্র্যাকটিস এরিয়া",
    href: "/practice-areas",
    intro: "ব্যক্তি ও প্রতিষ্ঠানের জন্য আইনভিত্তিক বিষয়সমূহ",
    items: ["Corporate & Commercial Law", "Civil & Property Law", "Family & Succession Law", "Criminal Law & Procedure", "Employment & Labour Law", "Taxation, VAT & Customs", "Intellectual Property", "Dispute Resolution"]
  },
  {
    label: "ব্যবসায়িক সেবা",
    href: "/business",
    intro: "ব্যবসা প্রতিষ্ঠা, নিবন্ধন ও কর্পোরেট সহায়তা",
    items: ["Trade Licence", "Company Name Clearance", "Company Incorporation", "Partnership Registration", "e-TIN & BIN Registration", "Import & Export Registration", "Foreign Investment", "NGO & Foundation"]
  },
  {
    label: "লাইসেন্স ও অনুমোদন",
    href: "/licences",
    intro: "শিল্প ও ব্যবসার ধরন অনুযায়ী অনুমোদন",
    items: ["Trade & Commerce", "Industry & Manufacturing", "Food & Agriculture", "Healthcare & Pharmaceuticals", "Education & Training", "Transport & Logistics", "Environment & Energy", "Technology & Telecom"]
  },
  {
    label: "রিসোর্স",
    href: "/resources",
    intro: "আইন, বিধিমালা, রায় ও ব্যবহারিক গাইড",
    items: ["Acts & Statutes", "Rules & Regulations", "Government Gazettes", "Supreme Court Judgments", "Legal Guides", "Compliance Checklists"]
  }
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  function closeMenus() {
    setMobileOpen(false);
    setActiveMenu(null);
  }

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setActiveMenu(null);
      }
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>বাংলাদেশের আইন ও ব্যবসায়িক তথ্যের স্বাধীন প্ল্যাটফর্ম</span>
          <span className="language-label">সহজবোধ্য · বাংলাদেশকেন্দ্রিক</span>
        </div>
      </div>

      <div className="container nav-shell">
        <Link href="/" className="brand" onClick={closeMenus} aria-label="LegalAdvice home">
          <span className="brand-symbol"><Scale size={25} /></span>
          <span className="brand-copy">
            <strong>Legal<span>Advice</span></strong>
            <small>LAW · BUSINESS · JUSTICE</small>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav id="primary-navigation" className={mobileOpen ? "main-nav is-open" : "main-nav"} aria-label="প্রধান নেভিগেশন">
          <Link href="/" onClick={closeMenus}>হোম</Link>
          {menus.map((menu) => {
            const menuId = `mega-${menu.href.slice(1)}`;
            const isOpen = activeMenu === menu.href;
            return (
              <div
                className="nav-dropdown"
                key={menu.href}
                onMouseEnter={() => setActiveMenu(menu.href)}
                onMouseLeave={() => setActiveMenu(null)}
                onFocus={() => setActiveMenu(menu.href)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveMenu(null);
                }}
              >
                <button
                  className="nav-dropdown-trigger"
                  onClick={() => setActiveMenu(isOpen ? null : menu.href)}
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  aria-haspopup="true"
                >
                  {menu.label}<ChevronDown size={14} />
                </button>
                {isOpen && (
                  <div className="mega-menu" id={menuId} role="region" aria-label={menu.label}>
                    <div className="mega-intro">
                      <span className="eyebrow">EXPLORE LEGALADVICE</span>
                      <h3>{menu.label}</h3>
                      <p>{menu.intro}</p>
                      <Link href={menu.href} onClick={closeMenus}>
                        সব বিষয় দেখুন <ArrowUpRight size={15} />
                      </Link>
                    </div>
                    <div className="mega-links">
                      {menu.items.map((item) => (
                        <Link href={menu.href} key={item} onClick={closeMenus}>
                          {item}<ArrowUpRight size={14} />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <Link href="/about" onClick={closeMenus}>আমাদের সম্পর্কে</Link>
          <Link className="nav-contact" href="/contact" onClick={closeMenus}>
            যোগাযোগ <ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
