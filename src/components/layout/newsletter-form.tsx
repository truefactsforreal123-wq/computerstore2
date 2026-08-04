"use client";

import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="newsletter-success" role="status">
        <Check size={18} aria-hidden="true" />
        <span>تم التسجيل. نعدك برسائل تستحق القراءة.</span>
      </div>
    );
  }

  return (
    <form
      className="newsletter-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (email.trim()) setSubmitted(true);
      }}
    >
      <label className="sr-only" htmlFor="newsletter-email">البريد الإلكتروني</label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="بريدك الإلكتروني"
        required
      />
      <button type="submit" aria-label="الاشتراك في النشرة البريدية">
        <ArrowLeft size={18} aria-hidden="true" />
      </button>
    </form>
  );
}
