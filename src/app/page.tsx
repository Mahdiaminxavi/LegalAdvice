import Link from "next/link";
import {
  ArrowUpRight, Scale, Building2, FileCheck2, BookOpen,
  ShieldCheck, BriefcaseBusiness, Landmark, Globe2, CheckCircle2
} from "lucide-react";

const areas = [
  { title: "Corporate & Commercial Law", desc: "কোম্পানি, চুক্তি, বাণিজ্য ও কর্পোরেট আইনি সহায়তা", icon: Building2, href: "/practice-areas" },
  { title: "Business Setup & Registration", desc: "ব্যবসা প্রতিষ্ঠা, নিবন্ধন ও প্রয়োজনীয় অনুমোদন", icon: BriefcaseBusiness, href: "/business" },
  { title: "Licences & Regulatory Approvals", desc: "খাতভিত্তিক লাইসেন্স, পারমিট ও নিয়ন্ত্রক অনুমোদন", icon: FileCheck2, href: "/licences" },
  { title: "Dispute Resolution", desc: "মধ্যস্থতা, সালিশ ও দেওয়ানি বিরোধ", icon: Scale, href: "/practice-areas" },
  { title: "Legal Research & Resources", desc: "আইন, বিধি, রায় ও ব্যবহারিক আইনি গাইড", icon: BookOpen, href: "/resources" },
  { title: "Compliance & Governance", desc: "নিয়ন্ত্রক পরিপালন, নীতি ও সুশাসন", icon: ShieldCheck, href: "/practice-areas" }
];

const journey = [
  { n: "01", title: "Explore", desc: "আপনার প্রয়োজন অনুযায়ী আইন ও সেবার বিভাগ খুঁজুন।" },
  { n: "02", title: "Understand", desc: "প্রাথমিক তথ্য, প্রয়োজনীয় কাগজপত্র ও প্রক্রিয়া জানুন।" },
  { n: "03", title: "Connect", desc: "প্রয়োজনে যোগ্য আইনজীবী বা সংশ্লিষ্ট কর্তৃপক্ষের সহায়তা নিন।" }
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> BANGLADESH LEGAL INFORMATION PLATFORM</div>
            <h1>আইন বুঝুন।<br /><em>সঠিক সিদ্ধান্ত</em> নিন।</h1>
            <p>
              বাংলাদেশের আইন, ব্যবসায়িক নিবন্ধন, লাইসেন্স, নিয়ন্ত্রক পরিপালন
              ও আইনি সেবা সম্পর্কে নির্ভরযোগ্য তথ্যের একটি স্বাধীন প্ল্যাটফর্ম।
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/practice-areas">
                আইনি বিষয় খুঁজুন <ArrowUpRight size={17} />
              </Link>
              <Link className="button button-secondary" href="/resources">রিসোর্স দেখুন</Link>
            </div>
            <div className="hero-note"><ShieldCheck size={17} /> তথ্যভিত্তিক নির্দেশনা · উৎস যাচাইকে অগ্রাধিকার</div>
          </div>
          <div className="hero-visual" aria-label="LegalAdvice visual identity">
            <div className="orbit orbit-large" />
            <div className="orbit orbit-small" />
            <div className="legal-emblem">
              <div className="emblem-mark"><Scale size={48} strokeWidth={1.25} /></div>
              <span className="emblem-rule" />
              <span className="emblem-caption">KNOW YOUR RIGHTS</span>
              <strong>LAW · BUSINESS · JUSTICE</strong>
            </div>
            <div className="floating-label label-top"><Landmark size={16} /> Bangladesh Law</div>
            <div className="floating-label label-bottom"><Globe2 size={16} /> Independent resource</div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><strong>Bangladesh-focused</strong><span>স্থানীয় আইন ও প্রেক্ষাপট</span></div>
          <div><strong>Bangla-first</strong><span>সহজ ভাষায় তথ্য</span></div>
          <div><strong>Source-conscious</strong><span>উৎস যাচাইয়ের অঙ্গীকার</span></div>
          <div><strong>Independent</strong><span>স্বতন্ত্র ডিজিটাল প্ল্যাটফর্ম</span></div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <div className="eyebrow dark">EXPLORE LEGAL KNOWLEDGE</div>
            <h2>আপনার প্রয়োজনের <em>আইনি বিভাগ</em></h2>
            <p>ব্যক্তি, উদ্যোক্তা ও প্রতিষ্ঠানের জন্য সাজানো বিষয়ভিত্তিক নির্দেশনা।</p>
          </div>
          <Link className="text-link" href="/practice-areas">সব বিভাগ <ArrowUpRight size={17} /></Link>
        </div>
        <div className="area-grid">
          {areas.map(({ title, desc, icon: Icon, href }) => (
            <Link href={href} className="area-card" key={title}>
              <div className="area-icon"><Icon size={23} /></div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="card-arrow"><ArrowUpRight size={18} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="dark-band">
        <div className="container band-grid">
          <div>
            <div className="eyebrow">A CLEARER WAY FORWARD</div>
            <h2>জটিল আইনি বিষয়কে<br /><em>সহজভাবে জানুন।</em></h2>
            <p>
              সঠিক তথ্য দিয়ে শুরু করুন। প্রতিটি পরিস্থিতিতে প্রযোজ্য আইন,
              নথি ও প্রক্রিয়া আলাদা হতে পারে—তাই সিদ্ধান্তের আগে যাচাই করুন।
            </p>
            <Link className="button button-light" href="/business">
              ব্যবসায়িক গাইড দেখুন <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="journey-list">
            {journey.map((item) => (
              <div className="journey-item" key={item.n}>
                <span>{item.n}</span>
                <div><strong>{item.title}</strong><p>{item.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container resource-callout">
        <div className="resource-symbol"><BookOpen size={30} /></div>
        <div className="resource-copy">
          <div className="eyebrow dark">LEGAL KNOWLEDGE HUB</div>
          <h2>আইন ও প্রয়োজনীয় রিসোর্স</h2>
          <p>বাংলাদেশের আইন, বিধিমালা, রায় ও ব্যবহারিক গাইডের জন্য একটি সুসংগঠিত জ্ঞানভান্ডার।</p>
        </div>
        <Link className="button button-outline" href="/resources">রিসোর্স এক্সপ্লোর করুন <ArrowUpRight size={17} /></Link>
      </section>

      <section className="disclaimer-strip">
        <div className="container disclaimer-inner">
          <CheckCircle2 size={18} />
          <p>LegalAdvice-এর কনটেন্ট সাধারণ তথ্যের জন্য; এটি কোনো নির্দিষ্ট বিষয়ে আইনজীবীর পরামর্শ নয়।</p>
          <Link href="/about">আরও জানুন <ArrowUpRight size={14} /></Link>
        </div>
      </section>
    </>
  );
}
