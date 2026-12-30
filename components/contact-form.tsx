"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { type SendResult, sendEmail } from "@/actions/sendEmail";

const idle: SendResult = { status: "idle", message: "" };

export default function ContactForm() {
  const [result, action, pending] = useActionState(sendEmail, idle);
  // Controlled, so a failed send never clears what was typed.
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [seen, setSeen] = useState(result);
  const form = useRef<HTMLFormElement>(null);

  if (result !== seen) {
    setSeen(result);
    if (result.status === "sent") {
      setEmail("");
      setMessage("");
    }
  }

  useEffect(() => {
    if (result.field) form.current?.querySelector<HTMLElement>(`[name="${result.field}"]`)?.focus();
  }, [result]);

  return (
    <form ref={form} className="kf" action={action} noValidate>
      <label htmlFor="email">Your email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={result.field === "email" || undefined}
        aria-describedby="form-status"
      />
      <label htmlFor="message">Message</label>
      <textarea
        id="message"
        name="message"
        rows={3}
        maxLength={5000}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        aria-invalid={result.field === "message" || undefined}
        aria-describedby="form-status"
      />
      <input className="vh" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p id="form-status" role="status">
        {pending ? "" : result.message}
      </p>
      <button aria-disabled={pending} onClick={(e) => pending && e.preventDefault()}>
        {pending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
