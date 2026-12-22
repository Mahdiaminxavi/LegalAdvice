import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found container">
      <div className="not-found-mark"><Scale size={30} /></div>
      <span className="eyebrow dark">404 · PAGE NOT FOUND</span>
      <h1>পৃষ্ঠা খুঁজে পাওয়া যায়নি</h1>
      <p>আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি সরানো হয়েছে, ঠিকানা পরিবর্তিত হয়েছে অথবা বর্তমানে পাওয়া যাচ্ছে না।</p>
      <Link className="button button-primary" href="/"><ArrowLeft size={16} /> হোমপেজে ফিরে যান</Link>
    </section>
  );
}
