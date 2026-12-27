"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { BUDGET_OPTIONS, ENQUIRY_LIMITS } from "@/lib/enquiry";
import { services } from "@/lib/services";
import styles from "./PublicPage.module.css";

export default function ContactForm({ initialService }: { initialService: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const errorRef = useRef<HTMLParagraphElement>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("sending");
    let message = "Your message was not sent. Check your connection and try again.";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      if (response.ok) {
        setStatus("sent");
        return;
      }
      const data = await response.json().catch(() => null);
      if (typeof data?.error === "string") message = data.error;
    } catch {
      // Keep the connection message above.
    }
    setError(message);
    setStatus("idle");
    requestAnimationFrame(() => errorRef.current?.focus());
  }

  if (status === "sent") {
    return (
      <div className={styles.success} role="status">
        <h2>Thank you, your message was received.</h2>
        We will reply to the email address you gave.
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && <p className={styles.error} role="alert" tabIndex={-1} ref={errorRef}>{error}</p>}
      <div className={styles.row}>
        <label className={styles.field}>Your name
          <input name="name" autoComplete="name" required maxLength={ENQUIRY_LIMITS.name} />
        </label>
        <label className={styles.field}>Email
          <input name="email" type="email" autoComplete="email" required maxLength={ENQUIRY_LIMITS.email} />
        </label>
      </div>
      <label className={styles.field}><span>Company <small>(optional)</small></span>
        <input name="company" autoComplete="organization" maxLength={ENQUIRY_LIMITS.company} />
      </label>
      <div className={styles.row}>
        <label className={styles.field}>Service
          <select name="service" defaultValue={initialService}>
            <option value="">Not sure yet</option>
            {services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
          </select>
        </label>
        <label className={styles.field}>Budget (US dollars)
          <select name="budget" defaultValue={BUDGET_OPTIONS[0]}>
            {BUDGET_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <label className={styles.field}>What do you need?
        <textarea name="message" required minLength={ENQUIRY_LIMITS.messageMin} maxLength={ENQUIRY_LIMITS.message} />
      </label>
      <div className={styles.trap} aria-hidden="true">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className={styles.submit} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p className={styles.note}>
        We use these details only to answer your enquiry. See the <Link href="/privacy">privacy notice</Link>.
      </p>
    </form>
  );
}
