"use client";

import { useState } from "react";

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
  "w-full rounded-[2px] border border-soil-deep/25 bg-chalk px-4 py-3 type-body text-soil-deep placeholder:text-soil-mid/50 focus:border-soil-deep focus:outline-2 focus:outline-offset-2 focus:outline-soil-deep";

const FIELD_BAD = "border-iron focus:border-iron focus:outline-iron";

const LABEL = "type-figure text-xs text-soil-mid";

const HINT = "type-body mt-1 text-xs text-soil-mid/80";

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
  if (!v.name.trim()) e.name = "We need a name to put on the quote.";
  if (!v.phone.trim()) e.phone = "A number we can reach you on.";
  else if (digitsOf(v.phone) !== 10)
    e.phone = "That is not a full 10-digit number.";
  if (!v.email.trim()) e.email = "We need somewhere to send the quote.";
  else if (!EMAIL_RE.test(v.email.trim()))
    e.email = "That address is missing an @ or a domain.";
  if (!v.details.trim()) e.details = "Tell us what the job is.";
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
      <div className="border-2 border-soil-deep p-6">
        <p className="type-display text-2xl">Got it.</p>
        <p className="type-body mt-3 text-soil-mid">
          We will come back to you. If it is urgent, call{" "}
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
            aria-describedby={errorFor("phone") ? "phone-error" : "phone-hint"}
            className={fieldCls("phone")}
          />
          <FieldError name="phone" msg={errorFor("phone")} />
          {!errorFor("phone") && (
            <p id="phone-hint" className={HINT}>
              Formats itself as you type.
            </p>
          )}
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
          aria-describedby={errorFor("email") ? "email-error" : "email-hint"}
          className={fieldCls("email")}
        />
        <FieldError name="email" msg={errorFor("email")} />
        {!errorFor("email") && (
          <p id="email-hint" className={HINT}>
            The written quote goes here.
          </p>
        )}
      </div>

      <div>
        <label className={LABEL} htmlFor="work">
          WHAT KIND OF WORK
        </label>
        <select id="work" name="work" className={`${FIELD} mt-2`}>
          <option>Not sure yet</option>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
        </select>
        <p className={HINT}>
          Pick the closest. We will sort it out on the walk-through.
        </p>
      </div>

      <div>
        <label className={LABEL} htmlFor="details">
          WHAT NEEDS DOING
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          placeholder="Where the site is, what is on it now, what has to come out, and when you need it clear."
          value={values.details}
          onChange={(e) => set("details")(e.target.value)}
          onBlur={blur("details")}
          aria-invalid={errorFor("details") ? true : undefined}
          aria-describedby={
            errorFor("details") ? "details-error" : "details-hint"
          }
          className={fieldCls("details")}
        />
        <FieldError name="details" msg={errorFor("details")} />
        {!errorFor("details") && (
          <p id="details-hint" className={HINT}>
            Access matters more than square footage — say how a machine gets in.
          </p>
        )}
      </div>

      {state === "error" && (
        <p className="type-body text-iron" role="alert">
          {message ?? "That did not send."} Email{" "}
          <a href={`mailto:${company.email}`} className="underline">
            {company.email}
          </a>{" "}
          instead.
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="type-figure bg-orange px-8 py-4 text-sm uppercase tracking-wide text-soil-deep transition-colors hover:bg-iron hover:text-chalk disabled:cursor-not-allowed disabled:opacity-50"
      >
        {state === "sending" ? "Sending" : "Send it"}
      </button>
    </form>
  );
}
