import { NextResponse } from "next/server";

import { company } from "@/content/company";

/**
 * Bid requests go out through Resend.
 *
 * This has to be a server route rather than a direct POST from the form: a
 * Resend key is a real secret, and anything reachable from the browser bundle
 * would let a stranger send mail as Genesis. The key is read here and never
 * leaves the server.
 *
 * No database, no stored personal data — the submission is turned into an
 * email and forgotten.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Caps are generous for a real enquiry and small enough to blunt abuse. */
const LIMITS = {
  name: 120,
  phone: 40,
  email: 200,
  work: 120,
  details: 5000,
} as const;

type Field = keyof typeof LIMITS;

/**
 * Best-effort throttle. Serverless instances are short-lived, so this stops a
 * burst from one source on a warm instance rather than providing a real quota.
 * If spam ever gets through, this is the thing to replace.
 */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) hits.clear();
  return recent.length > RATE_MAX;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Configuration problem, not the sender's fault — say so plainly.
    return NextResponse.json(
      { error: "The form is not connected to an inbox yet." },
      { status: 503 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Try again shortly." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  // Spam trap. A real person never fills this in.
  if (typeof body.botcheck === "string" && body.botcheck.length > 0) {
    // Look successful so a bot has no signal to tune against.
    return NextResponse.json({ ok: true });
  }

  const field = (key: Field) => {
    const raw = body[key];
    return typeof raw === "string" ? raw.trim().slice(0, LIMITS[key]) : "";
  };

  const name = field("name");
  const phone = field("phone");
  const email = field("email");
  const work = field("work");
  const details = field("details");

  if (!name || !phone || !email || !details) {
    return NextResponse.json(
      { error: "Name, phone, email and details are all required." },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "That email address does not look right." },
      { status: 400 },
    );
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Work", work || "Not given"],
  ];

  const text = [
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "What needs doing:",
    details,
  ].join("\n");

  const html = [
    "<table cellpadding=\"6\" style=\"border-collapse:collapse;font-family:sans-serif\">",
    ...rows.map(
      ([k, v]) =>
        `<tr><td style="color:#666">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`,
    ),
    "</table>",
    "<p style=\"font-family:sans-serif\"><strong>What needs doing</strong></p>",
    `<p style="font-family:sans-serif;white-space:pre-wrap">${esc(details)}</p>`,
  ].join("");

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: process.env.BID_FROM_EMAIL ?? "Genesis Excavation <onboarding@resend.dev>",
        // Override to route bids elsewhere, or to Resend's delivered@resend.dev
        // when testing without filling a real inbox.
        to: [process.env.BID_TO_EMAIL ?? company.email],
        // Replying in the mail client goes straight back to the sender.
        reply_to: email,
        subject: `Bid request — ${name}`,
        text,
        html,
      }),
    });

    if (!res.ok) {
      // Log server-side for diagnosis; never return provider detail to the client.
      console.error("Resend rejected the send:", res.status, await res.text());
      return NextResponse.json(
        { error: "That did not send." },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("Resend request failed:", err);
    return NextResponse.json({ error: "That did not send." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
