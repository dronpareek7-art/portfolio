import { useState } from "react";
import { FiArrowRight, FiCheckCircle, FiAlertCircle, FiLoader } from "react-icons/fi";
import { profile } from "../data/profile.js";

// Optional: get a free access key at web3forms.com and put it in .env as VITE_WEB3FORMS_KEY.
// Without a key the form opens the visitor's email app with the message pre-filled.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Tell me a little more (at least 10 characters).";
  return e;
}

const field =
  "w-full border border-line bg-chip/50 px-4 py-3.5 text-[15px] font-medium text-ink placeholder:text-faint transition-colors duration-200 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30";

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-red-500">
          <FiAlertCircle /> {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "", botcheck: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (values.botcheck) return; // spam bots fill the hidden field
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    const subject = `Portfolio message from ${values.name.trim()}`;

    if (!ACCESS_KEY) {
      const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error("rejected");
      setStatus("sent");
      setValues({ name: "", email: "", message: "", botcheck: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent" || status === "mailto") {
    return (
      <div role="status" className="border border-line bg-surface/60 p-8 md:p-10">
        <FiCheckCircle className="text-4xl text-emerald-500" />
        <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
          {status === "sent" ? "Message sent. Thank you!" : "Your email app should open now"}
        </h2>
        <p className="mt-3 max-w-md text-[14px] font-medium leading-[1.8] text-muted">
          {status === "sent"
            ? "I've received your message and will reply to you by email, usually within a day."
            : `If nothing opened, just email me at ${profile.email} and I'll get back to you.`}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-[13px] font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {/* honeypot: real visitors never see or fill this */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" tabIndex={-1} autoComplete="off" value={values.botcheck} onChange={set("botcheck")} />
        </label>
      </div>

      <Field id="name" label="Name" error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={set("name")}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={field}
        />
      </Field>

      <Field id="email" label="Email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="your.email@example.com"
          value={values.email}
          onChange={set("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={field}
        />
      </Field>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="What would you like to discuss?"
          value={values.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${field} resize-y`}
        />
      </Field>

      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 text-[14px] font-medium text-red-500">
          <FiAlertCircle className="mt-0.5 shrink-0" />
          Something went wrong while sending. Please try again, or email me directly at {profile.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex items-center gap-3 bg-ink px-7 py-4 font-mono text-[13px] font-semibold text-bg shadow-[6px_6px_0_rgb(var(--accent)/0.35)] transition-all duration-300 hover:bg-accent hover:shadow-[3px_3px_0_rgb(var(--ink)/0.25)] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {status === "sending" ? (
          <>
            Sending <FiLoader className="animate-spin" />
          </>
        ) : (
          <>
            Send Message <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
