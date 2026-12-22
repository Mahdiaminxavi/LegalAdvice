import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";

const pages = {
  "practice-areas": {
    title: "আইনি প্র্যাকটিস এরিয়া",
    eyebrow: "LEGAL PRACTICE AREAS",
    intro: "বাংলাদেশের প্রচলিত আইন ও প্রাসঙ্গিক আইনি বিষয়ের একটি বিষয়ভিত্তিক পরিচিতি। নির্দিষ্ট বিষয়ে প্রযোজ্যতা যাচাই করে নিন।",
    items: [
      "Corporate & Commercial Law", "Business & Company Law", "Civil & Property Law",
      "Family & Succession Law", "Criminal Law & Procedure", "Employment & Labour Law",
      "Taxation, VAT & Customs", "Banking & Financial Law", "Intellectual Property",
      "Dispute Resolution & Arbitration", "Construction & Real Estate", "Technology, Data & Cyber Law"
    ]
  },
  "business": {
    title: "ব্যবসা প্রতিষ্ঠা ও নিবন্ধন",
    eyebrow: "BUSINESS SETUP & REGISTRATION",
    intro: "বাংলাদেশে ব্যবসা শুরু, কাঠামো নির্বাচন, নিবন্ধন এবং প্রাথমিক কমপ্লায়েন্স সম্পর্কে পরিচিতিমূলক নির্দেশনা।",
    items: [
      "Sole Proprietorship & Trade Licence", "Company Name Clearance", "Company Incorporation",
      "Partnership Registration", "e-TIN & Tax Registration", "VAT / BIN Registration",
      "Import Registration Certificate (IRC)", "Export Registration Certificate (ERC)",
      "Foreign Investment & BIDA-related guidance", "NGO & Foundation Registration",
      "Branch / Liaison Office Guidance", "Annual Returns & Corporate Compliance"
    ]
  },
  "licences": {
    title: "লাইসেন্স, রেজিস্ট্রেশন ও অনুমোদন",
    eyebrow: "LICENCES · REGISTRATIONS · APPROVALS",
    intro: "ব্যবসার ধরন, কার্যক্রম, অবস্থান ও নিয়ন্ত্রক সংস্থার ভিত্তিতে প্রয়োজনীয় অনুমোদন ভিন্ন হতে পারে। নিচের তালিকা একটি প্রাথমিক শ্রেণিবিন্যাস।",
    items: [
      "Trade, Commerce & Business", "Industry & Manufacturing", "Food, Agriculture & Fisheries",
      "Healthcare & Pharmaceuticals", "Education & Training", "Transport, Logistics & Aviation",
      "Construction & Real Estate", "Environment, Energy & Utilities",
      "Telecommunications & Technology", "Banking, Finance & Insurance",
      "Tourism, Hospitality & Entertainment", "Import, Export & Customs"
    ]
  },
  "resources": {
    title: "আইন, রায় ও রিসোর্স",
    eyebrow: "LEGAL KNOWLEDGE HUB",
    intro: "আইন, বিধিমালা, সরকারি গেজেট, বিচারিক সিদ্ধান্ত এবং ব্যবহারিক গাইডের জন্য পরিকল্পিত জ্ঞানভান্ডার। প্রকাশের আগে প্রতিটি নথির উৎস ও সর্বশেষ অবস্থা যাচাই করা হবে।",
    items: [
      "Acts & Statutes", "Rules & Regulations", "Government Gazettes & Circulars",
      "Supreme Court Judgments", "High Court Division Decisions",
      "Appellate Division Decisions", "Legal Guides & Explainers",
      "Compliance Checklists", "Forms & Official Resources", "Research & Commentary"
    ]
  },
  "about": {
    title: "LegalAdvice সম্পর্কে",
    eyebrow: "ABOUT THE PLATFORM",
    intro: "LegalAdvice একটি স্বাধীন, বাংলাদেশ-কেন্দ্রিক আইনি তথ্য ও সেবা-নির্দেশনা প্ল্যাটফর্ম। এর লক্ষ্য হলো জটিল আইনি বিষয়কে সুসংগঠিত ও সহজবোধ্যভাবে উপস্থাপন করা।",
    items: [
      "স্বাধীন ব্র্যান্ড ও সম্পাদকীয় কাঠামো",
      "বাংলা-প্রথম, দ্বিভাষিক-প্রস্তুত অভিজ্ঞতা",
      "আইনি উৎস ও তথ্য যাচাইকে অগ্রাধিকার",
      "ব্যবহারকারী-কেন্দ্রিক বিষয়ভিত্তিক নেভিগেশন"
    ]
  },
  "contact": {
    title: "যোগাযোগ করুন",
    eyebrow: "CONTACT LEGALADVICE",
    intro: "সাধারণ অনুসন্ধান, কনটেন্ট সংশোধন বা প্ল্যাটফর্ম-সংক্রান্ত মতামতের জন্য আমাদের সঙ্গে যোগাযোগ করুন।",
    items: [
      "সাধারণ অনুসন্ধান",
      "তথ্য সংশোধনের অনুরোধ",
      "কনটেন্ট বা উৎস সংক্রান্ত মতামত",
      "প্রযুক্তিগত সহায়তা"
    ]
  },
  "privacy": {
    title: "গোপনীয়তা নীতি",
    eyebrow: "PRIVACY",
    intro: "এই প্রাথমিক গোপনীয়তা নীতি-পাতাটি প্রকাশের আগে প্রকৃত ডেটা সংগ্রহ, কুকি, অ্যানালিটিক্স ও যোগাযোগ ব্যবস্থার সঙ্গে সামঞ্জস্য করে পর্যালোচনা করতে হবে।",
    items: [
      "প্রয়োজনের অতিরিক্ত ব্যক্তিগত তথ্য সংগ্রহ করা হবে না",
      "যোগাযোগের তথ্য নির্দিষ্ট অনুসন্ধানের উত্তর দিতে ব্যবহৃত হবে",
      "প্রয়োজনীয় কুকি ও অ্যানালিটিক্স ব্যবহারের বিষয় স্পষ্টভাবে জানানো হবে",
      "তথ্য সংরক্ষণ ও মুছে ফেলার অনুরোধের প্রক্রিয়া প্রকাশ করা হবে"
    ]
  }
} as const;

type PageSlug = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = Object.hasOwn(pages, slug) ? pages[slug as PageSlug] : undefined;
  return { title: page?.title ?? "LegalAdvice" };
}

export default async function InformationPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!Object.hasOwn(pages, slug)) notFound();
  const page = pages[slug as PageSlug];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">{page.eyebrow}</div>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <div className="breadcrumbs"><Link href="/">হোম</Link><span>/</span>{page.title}</div>
        </div>
      </section>
      <section className="container section content-layout">
        <div className="content-main">
          <div className="section-heading compact">
            <div><div className="eyebrow dark">EXPLORE TOPICS</div><h2>বিষয়সমূহ</h2></div>
          </div>
          <div className="topic-grid">
            {page.items.map((item, index) => (
              <article className="topic-card" key={item}>
                <span className="topic-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item}</h3>
                  <p>এই বিষয়ের আওতায় প্রযোজ্য আইন, প্রক্রিয়া ও প্রয়োজনীয় নথি সম্পর্কে যাচাইকৃত তথ্য যুক্ত করা হবে।</p>
                </div>
                <ArrowUpRight size={17} />
              </article>
            ))}
          </div>
        </div>
        <aside className="notice-card">
          <CheckCircle2 size={23} />
          <h3>গুরুত্বপূর্ণ তথ্য</h3>
          <p>
            এই ওয়েবসাইটের তথ্য সাধারণ জ্ঞান ও প্রাথমিক ধারণার জন্য।
            এটি কোনো নির্দিষ্ট ঘটনার আইনি মতামত বা আইনজীবীর পরামর্শ নয়।
          </p>
          <Link href="/contact">প্রশ্ন বা সংশোধনী জানান <ArrowUpRight size={15} /></Link>
        </aside>
      </section>
      {slug === "contact" && <section className="container section"><ContactForm /></section>}
    </>
  );
}
