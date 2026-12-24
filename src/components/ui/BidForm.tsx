"use client";

import { useEffect, useRef, useState } from "react";

import { company } from "@/content/company";
import { services } from "@/content/services";

/**
 * Posts to /api/bid, which sends the mail through Resend. No database and no
 * stored personal data — the submission becomes an email and is forgotten.
 *
 * The send deliberately does NOT happen here. A Resend key is a real secret, so
 * it lives on the server route; a key readable from this bundle would let a
 * stranger send mail as Genesis. That is also why the form cannot tell up front
 * whether the inbox is wired up — it submits, and the route says.
 *
 * Validation runs twice on purpose: here, so the message is in our own voice
 * and arrives before a round trip, and again in the route, because anything
 * sent from a browser can be forged.
 */

const FIELD =
  "w-full rounded-[2px] border border-soil-deep/25 bg-chalk px-4 py-3 type-body text-soil-deep placeholder:text-soil-mid/50 transition-[border-color] focus:border-soil-deep focus:outline-2 focus:outline-offset-2 focus:outline-soil-deep";

const FIELD_BAD = "border-iron focus:border-iron focus:outline-iron";

const LABEL = "type-figure text-xs text-soil-mid";

/**
 * US ten digits, formatted as they are typed. Anything pasted in — dots,
 * dashes, a leading +1 — collapses to digits first, so a number copied off a
 * website lands in the same shape as one typed by hand.
 */
function formatPhone(input: string) {
  let d = input.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

const digitsOf = (s: string) => s.replace(/\D/g, "").length;

/** Deliberately permissive — the only real test of an address is sending to it. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Values = { name: string; phone: string; email: string; details: string };
type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.phone.trim()) e.phone = "Please enter a phone number.";
  else if (digitsOf(v.phone) !== 10)
    e.phone = "That is not a full 10-digit number.";
  if (!v.email.trim()) e.email = "Please enter an email address.";
  else if (!EMAIL_RE.test(v.email.trim()))
    e.email = "That address is missing an @ or a domain.";
  if (!v.details.trim()) e.details = "Please tell us about the project.";
  return e;
}

const EMPTY: Values = { name: "", phone: "", email: "", details: "" };

/** Source order, so the first complaint is the topmost field on screen. */
const ORDER: (keyof Values)[] = ["name", "phone", "email", "details"];

function FieldError({ name, msg }: { name: keyof Values; msg: string | null }) {
  if (!msg) return null;
  return (
    <p id={`${name}-error`} className="type-body mt-1 text-xs text-iron">
      {msg}
    </p>
  );
}

export function BidForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState<string | null>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  /**
   * Errors surface on blur, or once a submit has been attempted — never while
   * someone is still typing their first answer into a field.
   */
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>(
    {},
  );

  /**
   * The form unmounts on success, which would drop keyboard focus and leave a
   * screen reader silent. Moving focus to the thank-you panel fixes both.
   */
  const sentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state === "sent") sentRef.current?.focus();
  }, [state]);

  const set = (key: keyof Values) => (raw: string) => {
    const next = { ...values, [key]: key === "phone" ? formatPhone(raw) : raw };
    setValues(next);
    // Once a field has been marked wrong, re-check as it is fixed so the
    // message clears the moment it stops being true.
    if (touched[key]) setErrors(validate(next));
  };

  const blur = (key: keyof Values) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const errorFor = (key: keyof Values) =>
    touched[key] ? (errors[key] ?? null) : null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, details: true });
    const firstBad = ORDER.find((key) => found[key]);
    if (firstBad) {
      // Focus off the errors just computed, not off the DOM: the state updates
      // above have not rendered yet, so aria-invalid is still a frame stale.
      form.querySelector<HTMLElement>(`#${firstBad}`)?.focus();
      return;
    }

    setState("sending");
    setMessage(null);
    const data = new FormData(form);
    try {
      const res = await fetch("/api/bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (res.ok) {
        setState("sent");
        return;
      }
      const body = await res.json().catch(() => null);
      setMessage(body?.error ?? null);
      setState("error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        className="scroll-mt-32 border-2 border-soil-deep p-6 transition-opacity duration-200 starting:opacity-0"
      >
        <p className="type-display text-2xl">Thank you.</p>
        <p className="type-body mt-3 text-soil-mid">
          Your message has been sent and we will be in touch. For anything
          time-sensitive, call{" "}
          <a href={company.phone.href} className="underline">
            {company.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  const fieldCls = (key: keyof Values) =>
    `${FIELD} mt-2 ${errorFor(key) ? FIELD_BAD : ""}`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Spam trap. Real people never fill this in; the route drops anything
          that arrives with it set. */}
      <input
        type="text"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="name">
            NAME
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Jane Whitaker"
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            onBlur={blur("name")}
            aria-invalid={errorFor("name") ? true : undefined}
            aria-describedby={errorFor("name") ? "name-error" : undefined}
            className={fieldCls("name")}
          />
          <FieldError name="name" msg={errorFor("name")} />
        </div>

        <div>
          <label className={LABEL} htmlFor="phone">
            PHONE
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(253) 232-8481"
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            onBlur={blur("phone")}
            aria-invalid={errorFor("phone") ? true : undefined}
            aria-describedby={errorFor("phone") ? "phone-error" : undefined}
            className={fieldCls("phone")}
          />
          <FieldError name="phone" msg={errorFor("phone")} />
        </div>
      </div>

      <div>
        <label className={LABEL} htmlFor="email">
          EMAIL
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="jane@company.com"
          value={values.email}
          onChange={(e) => set("email")(e.target.value)}
          onBlur={blur("email")}
          aria-invalid={errorFor("email") ? true : undefined}
          aria-describedby={errorFor("email") ? "email-error" : undefined}
          className={fieldCls("email")}
        />
        <FieldError name="email" msg={errorFor("email")} />
      </div>

      <div>
        <label className={LABEL} htmlFor="work">
          TYPE OF WORK
        </label>
        <select id="work" name="work" className={`${FIELD} mt-2`}>
          <option>General inquiry</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={LABEL} htmlFor="details">
          PROJECT DETAILS
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          placeholder="Project name and location, scope of work, schedule, and whether you are the owner, agency or general contractor."
          value={values.details}
          onChange={(e) => set("details")(e.target.value)}
          onBlur={blur("details")}
          aria-invalid={errorFor("details") ? true : undefined}
          aria-describedby={errorFor("details") ? "details-error" : undefined}
          className={fieldCls("details")}
        />
        <FieldError name="details" msg={errorFor("details")} />
      </div>

      {state === "error" && (
        <p className="type-body text-iron transition-opacity duration-200 starting:opacity-0" role="alert">
          {message ?? "Your message did not send."} Email{" "}
          <a href={`mailto:${company.email}`} className="underline">
            {company.email}
          </a>{" "}
          instead.
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="type-figure min-w-44 bg-orange px-8 py-4 text-sm uppercase tracking-wide text-soil-deep transition-[color,background-color,border-color,translate] active:translate-y-px hover:bg-iron hover:text-chalk active:bg-iron active:text-chalk disabled:pointer-events-none"
      >
        {state === "sending" ? (
          <span className="inline-flex items-center gap-2">
            Sending
            <span aria-hidden="true" className="inline-flex gap-1">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="h-1 w-1 animate-sending bg-current"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </span>
          </span>
        ) : (
          "Send message"
        )}
      </button>
      <p role="status" className="sr-only">
        {state === "sending" ? "Sending your message" : ""}
      </p>
    </form>
  );
}
