import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Building2,
  FileCheck2, Handshake, Landmark, Scale, ShieldCheck, Users
} from "lucide-react";

const popularTasks = [
  { title: "ব্যবসা শুরু করতে চাই", detail: "নিবন্ধন, ট্রেড লাইসেন্স ও প্রাথমিক অনুমোদন", href: "/business", icon: BriefcaseBusiness },
  { title: "কোন লাইসেন্স লাগবে?", detail: "ব্যবসা ও শিল্পভিত্তিক লাইসেন্সের ধারণা", href: "/licences", icon: FileCheck2 },
  { title: "একটি আইনি বিষয় বুঝতে চাই", detail: "আইনের বিভাগ, অধিকার ও প্রক্রিয়া", href: "/practice-areas", icon: Scale },
  { title: "আইন ও সরকারি নথি খুঁজছি", detail: "আইন, বিধিমালা ও প্রকাশিত রিসোর্স", href: "/resources", icon: BookOpen }
];

const areas = [
  { title: "কর্পোরেট ও বাণিজ্যিক আইন", desc: "কোম্পানি, চুক্তি, ব্যবসায়িক লেনদেন ও কর্পোরেট পরিচালনা।", icon: Building2, href: "/practice-areas" },
  { title: "ব্যবসা প্রতিষ্ঠা ও নিবন্ধন", desc: "নতুন উদ্যোগ, কোম্পানি, অংশীদারি ও প্রয়োজনীয় নিবন্ধন।", icon: BriefcaseBusiness, href: "/business" },
  { title: "লাইসেন্স ও নিয়ন্ত্রক অনুমোদন", desc: "ব্যবসার ধরন অনুযায়ী লাইসেন্স, পারমিট ও অনুমোদন।", icon: FileCheck2, href: "/licences" },
  { title: "বিরোধ নিষ্পত্তি", desc: "মধ্যস্থতা, সালিশ এবং দেওয়ানি বিরোধ সম্পর্কে প্রাথমিক ধারণা।", icon: Handshake, href: "/practice-areas" },
  { title: "ব্যক্তিগত ও পারিবারিক আইন", desc: "পরিবার, সম্পত্তি, উত্তরাধিকার ও ব্যক্তিগত অধিকার।", icon: Users, href: "/practice-areas" },
  { title: "আইন ও গবেষণা", desc: "প্রকাশিত আইন, বিধিমালা, রায় ও তথ্যভিত্তিক গাইড।", icon: Landmark, href: "/resources" }
];

export default function HomePage() {
  return (
    <>
      <section className="human-hero">
        <div className="container human-hero-grid">
          <div className="human-hero-copy">
            <div className="eyebrow dark"><span className="eyebrow-line" /> বাংলাদেশের আইন ও ব্যবসায়িক তথ্য</div>
            <h1>আইনি বিষয় জটিল হতে পারে। <em>শুরুটা হোক সহজভাবে।</em></h1>
            <p>আপনি ব্যক্তিগত কোনো বিষয় বুঝতে চান, ব্যবসা শুরু করতে চান, কিংবা প্রয়োজনীয় লাইসেন্স খুঁজছেন—প্রাসঙ্গিক তথ্য ও পরবর্তী পদক্ষেপ খুঁজে পেতে LegalAdvice পাশে আছে।</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/practice-areas">আইনি বিষয়গুলো দেখুন <ArrowUpRight size={17} /></Link>
              <Link className="human-text-link" href="/about">LegalAdvice সম্পর্কে জানুন <ArrowRight size={16} /></Link>
            </div>
            <div className="human-note"><ShieldCheck size={17} /> সহজ ভাষা · বিষয়ভিত্তিক নির্দেশনা · উৎস যাচাইয়ের অগ্রাধিকার</div>
          </div>
          <aside className="start-panel" aria-label="দ্রুত শুরু করুন">
            <div className="start-panel-heading">
              <span className="start-kicker">START HERE</span>
              <h2>আপনি কী খুঁজছেন?</h2>
              <p>আপনার প্রয়োজনের সঙ্গে মেলে এমন একটি বিষয় বেছে নিন।</p>
            </div>
            <div className="task-list">
              {popularTasks.map(({ title, detail, href, icon: Icon }, index) => (
                <Link href={href} className="task-link" key={title}>
                  <span className="task-icon"><Icon size={20} /></span>
                  <span className="task-copy"><strong>{title}</strong><small>{detail}</small></span>
                  <ArrowUpRight className="task-arrow" size={17} />
                </Link>
              ))}
            </div>
            <div className="start-panel-foot">কোথা থেকে শুরু করবেন বুঝতে না পারলে <Link href="/contact">আমাদের সঙ্গে যোগাযোগ করুন</Link>।</div>
          </aside>
        </div>
      </section>

      <section className="human-principles">
        <div className="container principles-grid">
          <div><span className="principle-number">01</span><strong>সহজ ভাষায়</strong><p>জটিল বিষয়কে ধাপে ধাপে বোঝার মতো করে উপস্থাপন।</p></div>
          <div><span className="principle-number">02</span><strong>বাংলাদেশকেন্দ্রিক</strong><p>বাংলাদেশের আইন ও প্রশাসনিক প্রেক্ষাপটকে গুরুত্ব।</p></div>
          <div><span className="principle-number">03</span><strong>তথ্য ও উৎস</strong><p>যেখানে সম্ভব, মূল আইন ও সরকারি উৎসের দিকে নির্দেশনা।</p></div>
        </div>
      </section>

      <section className="section container human-areas">
        <div className="section-heading">
          <div>
            <div className="eyebrow dark">EXPLORE BY SUBJECT</div>
            <h2>কোন বিষয়ে তথ্য <em>প্রয়োজন?</em></h2>
            <p>প্রয়োজন অনুযায়ী বিভাগ বেছে নিন। প্রতিটি বিভাগ থেকে সংশ্লিষ্ট বিষয় ও গাইডে যেতে পারবেন।</p>
          </div>
          <Link className="text-link" href="/practice-areas">সব বিভাগ দেখুন <ArrowUpRight size={17} /></Link>
        </div>
        <div className="human-area-list">
          {areas.map(({ title, desc, icon: Icon, href }, index) => (
            <Link href={href} className="human-area-item" key={title}>
              <span className="human-area-index">0{index + 1}</span>
              <span className="human-area-icon"><Icon size={22} strokeWidth={1.7} /></span>
              <span className="human-area-copy"><strong>{title}</strong><small>{desc}</small></span>
              <ArrowUpRight className="human-area-arrow" size={19} />
            </Link>
          ))}
        </div>
      </section>

      <section className="human-guide-band">
        <div className="container human-guide-grid">
          <div className="guide-intro">
            <div className="eyebrow">A PRACTICAL PLACE TO BEGIN</div>
            <h2>তথ্য জানুন।<br /><em>তারপর সিদ্ধান্ত নিন।</em></h2>
            <p>আইনি বিষয়ে সবার পরিস্থিতি এক নয়। তাই কোনো পদক্ষেপ নেওয়ার আগে আপনার ক্ষেত্রে প্রযোজ্য আইন, নথি, সময়সীমা ও কর্তৃপক্ষের নির্দেশনা যাচাই করুন।</p>
            <Link className="button button-light" href="/resources">আইনি রিসোর্স দেখুন <ArrowUpRight size={17} /></Link>
          </div>
          <div className="guide-steps">
            <div className="guide-step"><span>১</span><div><strong>আপনার বিষয়টি চিহ্নিত করুন</strong><p>ব্যক্তিগত, পারিবারিক, ব্যবসায়িক বা নিয়ন্ত্রক—কোন ধরনের তথ্য দরকার তা ঠিক করুন।</p></div></div>
            <div className="guide-step"><span>২</span><div><strong>প্রাসঙ্গিক তথ্য পড়ুন</strong><p>সংশ্লিষ্ট বিভাগ, প্রক্রিয়া ও প্রয়োজনীয় নথি সম্পর্কে প্রাথমিক ধারণা নিন।</p></div></div>
            <div className="guide-step"><span>৩</span><div><strong>প্রয়োজনে পেশাগত সহায়তা নিন</strong><p>আপনার নির্দিষ্ট পরিস্থিতিতে সিদ্ধান্তের আগে যোগ্য আইনজীবীর সঙ্গে কথা বলুন।</p></div></div>
          </div>
        </div>
      </section>

      <section className="human-contact-section">
        <div className="container human-contact-inner">
          <div className="contact-mark"><Scale size={27} strokeWidth={1.6} /></div>
          <div><span className="eyebrow dark">NEED A PLACE TO START?</span><h2>আপনার প্রশ্নটি কোথা থেকে শুরু করবেন বুঝতে পারছেন না?</h2><p>আপনার অনুসন্ধানটি আমাদের জানান। আমরা প্রাসঙ্গিক তথ্য বা সঠিক বিভাগ খুঁজে পেতে সাহায্য করার চেষ্টা করব।</p></div>
          <Link className="button button-outline" href="/contact">যোগাযোগ করুন <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="disclaimer-strip">
        <div className="container disclaimer-inner">
          <ShieldCheck size={18} />
          <p>LegalAdvice-এর তথ্য সাধারণ জ্ঞান ও প্রাথমিক নির্দেশনার জন্য। এটি আইনজীবীর পরামর্শ বা নির্দিষ্ট মামলার আইনি মতামতের বিকল্প নয়।</p>
          <Link href="/about">ব্যবহারের শর্ত <ArrowUpRight size={14} /></Link>
        </div>
      </section>
    </>
  );
}
