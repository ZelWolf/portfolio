"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "./icons";

type FormState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const submitting = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    submitting.current = true;
    setState("sending");
    setMessage("Sending your message…");
    const formData = new FormData(form);
    try {
      const configuration = await fetch("/api/contact/config", {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      });
      if (!configuration.ok) throw new Error("Contact unavailable");
      const config: { accessKey?: string } = await configuration.json();
      if (!config.accessKey) throw new Error("Contact unavailable");
      formData.set("access_key", config.accessKey);
      formData.set("subject", "New message from Ananay’s portfolio");
      formData.set("from_name", "Portfolio contact form");
      formData.set(
        "page_url",
        window.location.origin + window.location.pathname,
      );
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        signal: AbortSignal.timeout(20000),
      });
      const data: { success?: boolean } = await response.json();
      if (!response.ok || data.success !== true)
        throw new Error("Delivery failed");
      setState("success");
      setMessage(
        "Message sent. Thanks for getting in touch. I’ll get back to you soon.",
      );
      form.reset();
    } catch {
      setState("error");
      setMessage(
        "Your message couldn’t be sent. Please try again, or reach me on LinkedIn.",
      );
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={onSubmit}
      aria-label="Contact Ananay"
    >
      <fieldset disabled={state === "sending"}>
        <legend className="sr-only">Send a message</legend>
        <div className="form-row">
          <label>
            Your name
            <input
              name="name"
              type="text"
              placeholder="Ada Lovelace"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              placeholder="ada@company.com"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
        </div>
        <label>
          What do you have in mind?
          <textarea
            name="message"
            placeholder="A role, a project, or something you’d like to discuss…"
            rows={4}
            required
            minLength={10}
            maxLength={4000}
          />
        </label>
        <input
          type="checkbox"
          name="botcheck"
          className="honeypot"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
        />
        <div className="form-bottom">
          <span>I’ll reply to the email you provide.</span>
          <button
            className="button button-primary"
            type="submit"
            disabled={state === "sending"}
          >
            {state === "sending" ? (
              <>
                <span className="spinner" /> Sending…
              </>
            ) : (
              <>
                Send message <Icon name="send" size={16} />
              </>
            )}
          </button>
        </div>
      </fieldset>
      <p
        className={`form-status status-${state}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {state === "success" && <Icon name="check" size={16} />}
        {message}
      </p>
      <p className="form-privacy">
        Your message is delivered through{" "}
        <a
          href="https://web3forms.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Web3Forms
        </a>
        .
      </p>
      <noscript>
        <p className="form-status">
          JavaScript is needed for this form. You can also contact me on
          LinkedIn.
        </p>
      </noscript>
    </form>
  );
}
