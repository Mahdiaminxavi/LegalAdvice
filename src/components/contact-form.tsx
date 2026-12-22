"use client";

import { FormEvent, useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "বার্তা পাঠানো যায়নি। পরে আবার চেষ্টা করুন।");
      }

      form.reset();
      setStatus("success");
      setMessage("আপনার বার্তা গ্রহণ করা হয়েছে। ধন্যবাদ।");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "একটি সমস্যা হয়েছে।");
    }
  }

  return (
    <section className="contact-form-card" aria-labelledby="contact-form-title">
      <div className="eyebrow dark">SEND AN ENQUIRY</div>
      <h2 id="contact-form-title">বার্তা পাঠান</h2>
      <p>সাধারণ অনুসন্ধান, তথ্য সংশোধন বা ওয়েবসাইট-সংক্রান্ত মতামত পাঠাতে পারেন।</p>
      <form onSubmit={handleSubmit}>
        <div className="contact-form-grid">
          <label>আপনার নাম<input name="name" autoComplete="name" maxLength={100} required /></label>
          <label>ইমেইল<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        </div>
        <label>বিষয়<input name="subject" maxLength={150} required /></label>
        <label>আপনার বার্তা<textarea name="message" rows={6} minLength={10} maxLength={5000} required /></label>
        <label className="contact-honeypot" aria-hidden="true">
          Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <button className="button button-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "পাঠানো হচ্ছে…" : "বার্তা পাঠান"} <Send size={16} />
        </button>
      </form>
      {message && (
        <p className={status === "success" ? "form-status success" : "form-status error"} role="status">
          {status === "success" ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
          {message}
        </p>
      )}
    </section>
  );
}
