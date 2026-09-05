"use client";

import { useState } from "react";

import { company } from "@/content/company";
import { services } from "@/content/services";

/**
 * Posts straight to Web3Forms — no backend, no database, no stored personal
 * data. The submission lands in Stan's inbox.
 *
 * The access key comes from NEXT_PUBLIC_WEB3FORMS_KEY. Without it the form
 * cannot deliver, so rather than render a button that silently fails we show
 * the phone and email instead. See README.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const FIELD =
  "w-full rounded-[2px] border border-soil-deep/25 bg-chalk px-4 py-3 type-body text-soil-deep placeholder:text-soil-mid/60 focus:border-soil-deep";

const LABEL = "type-figure text-xs text-soil-mid";

export function BidForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  if (!ACCESS_KEY) {
    return (
      <div className="border border-soil-deep/25 p-6">
        <p className="type-body text-soil-mid">
          The bid form is not connected yet. Call or email and we will pick it
          up the same way.
        </p>
        <a
          href={company.phone.href}
          className="type-figure mt-4 block text-3xl text-soil-deep hover:underline"
        >
          {company.phone.display}
        </a>
        <a
          href={`mailto:${company.email}`}
          className="type-body mt-2 block text-soil-mid hover:underline"
        >
          {company.email}
        </a>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="border-2 border-soil-deep p-6">
        <p className="type-display text-2xl">Got it.</p>
        <p className="type-body mt-3 text-soil-mid">
          We will come back to you. If it is urgent, call {""}
          <a href={company.phone.href} className="underline">
            {company.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input type="hidden" name="access_key" value={ACCESS_KEY} />
      <input
        type="hidden"
        name="subject"
        value="Bid request from genesisexcavating.com"
      />
      {/* Spam trap. Real people never fill this in. */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="name">
            NAME
          </label>
          <input id="name" name="name" required className={`${FIELD} mt-2`} />
        </div>
        <div>
          <label className={LABEL} htmlFor="phone">
            PHONE
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className={`${FIELD} mt-2`}
          />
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
          required
          className={`${FIELD} mt-2`}
        />
      </div>

      <div>
        <label className={LABEL} htmlFor="site">
          WHERE IS THE SITE
        </label>
        <input
          id="site"
          name="site"
          placeholder="Address or nearest cross streets"
          className={`${FIELD} mt-2`}
        />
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
      </div>

      <div>
        <label className={LABEL} htmlFor="details">
          WHAT NEEDS DOING
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          required
          placeholder="What is on the site now, what has to come out, and when you need it clear."
          className={`${FIELD} mt-2`}
        />
      </div>

      {state === "error" && (
        <p className="type-body text-iron">
          That did not send. Call {company.phone.display} instead.
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="type-figure bg-orange px-8 py-4 text-sm uppercase tracking-wide text-soil-deep transition-colors hover:bg-iron hover:text-chalk disabled:opacity-60"
      >
        {state === "sending" ? "Sending" : "Send it"}
      </button>
    </form>
  );
}
