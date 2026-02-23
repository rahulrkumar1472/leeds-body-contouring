import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { stripTags } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2).max(100),
  phone: z.string().min(8).max(30),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().min(10).max(1000),
  consent: z.literal(true),
  website: z.string().optional().or(z.literal("")),
  turnstileToken: z.string().optional().or(z.literal(""))
});

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();
const resendClient = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

async function verifyTurnstileToken(input: { token: string; ip: string }) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    return true;
  }

  if (!input.token) {
    return false;
  }

  const formData = new URLSearchParams();
  formData.set("secret", secret);
  formData.set("response", input.token);
  formData.set("remoteip", input.ip);

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: formData.toString(),
        cache: "no-store"
      }
    );

    if (!response.ok) {
      return false;
    }

    const payload = (await response.json()) as { success?: boolean };
    return Boolean(payload.success);
  } catch {
    return false;
  }
}

async function sendEmail(payload: {
  fullName: string;
  phone: string;
  email: string;
  message: string;
}) {
  const to = process.env.CONTACT_TO_EMAIL;
  if (!resendClient || !to) {
    return false;
  }

  await resendClient.emails.send({
    from:
      process.env.CONTACT_FROM_EMAIL ||
      "Leeds Body Contouring <no-reply@leedsbodycontouring.co.uk>",
    to: [to],
    subject: "New Leeds Body Contouring enquiry",
    replyTo: payload.email || undefined,
    text: [
      `Name: ${payload.fullName}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email || "Not provided"}`,
      "",
      "Message:",
      payload.message
    ].join("\n")
  });

  return true;
}

async function sendWebhook(payload: {
  fullName: string;
  phone: string;
  email: string;
  message: string;
}) {
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    return false;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      source: "leeds-body-contouring",
      timestamp: new Date().toISOString(),
      payload
    }),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Webhook failed: ${response.status}`);
  }

  return true;
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entries = requestLog.get(ip) || [];
  const recent = entries.filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") || "";
  const ip = forwardedFor.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  if (parsed.data.website) {
    // Honeypot trap: return success to avoid signal leakage.
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const turnstileOk = await verifyTurnstileToken({
    token: parsed.data.turnstileToken || "",
    ip
  });

  if (!turnstileOk) {
    return NextResponse.json({ error: "Spam check failed. Please try again." }, { status: 400 });
  }

  const payload = {
    ...parsed.data,
    fullName: stripTags(parsed.data.fullName),
    phone: stripTags(parsed.data.phone),
    email: parsed.data.email ? stripTags(parsed.data.email) : "",
    message: stripTags(parsed.data.message),
    website: "",
    turnstileToken: ""
  };

  const shouldEmail = Boolean(resendClient && process.env.CONTACT_TO_EMAIL);
  const shouldWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL);

  const outcomes = await Promise.allSettled([
    shouldEmail ? sendEmail(payload) : Promise.resolve(false),
    shouldWebhook ? sendWebhook(payload) : Promise.resolve(false)
  ]);

  const fulfilled = outcomes
    .filter(
      (item): item is PromiseFulfilledResult<boolean> => item.status === "fulfilled"
    )
    .map((item) => item.value);
  const successes = fulfilled.filter(Boolean).length;
  const hasConfiguredDelivery = shouldEmail || shouldWebhook;

  outcomes
    .filter((item): item is PromiseRejectedResult => item.status === "rejected")
    .forEach((item) => {
      console.error("[contact-delivery-error]", item.reason);
    });

  if (!hasConfiguredDelivery) {
    console.info("[contact-enquiry-staging]", payload);
    return NextResponse.json({ ok: true, mode: "staging-log" }, { status: 200 });
  }

  if (hasConfiguredDelivery && successes === 0) {
    return NextResponse.json(
      { error: "Unable to deliver enquiry right now. Please call the clinic directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
