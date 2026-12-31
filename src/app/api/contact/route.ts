import { z } from "zod";

import { getServerEnv } from "@/env";
import { ApiError, handle } from "@/lib/api";
import { BRIEF_KINDS, BRIEF_LIMITS } from "@/lib/brief";

/**
 * The contact form. Checks the message and passes it on to `CONTACT_ENDPOINT`
 * (a form inbox, a CRM or a webhook that accepts JSON).
 */
const briefSchema = z.object({
  name: z.string().trim().min(1).max(BRIEF_LIMITS.name),
  email: z.email().max(BRIEF_LIMITS.email),
  company: z.string().trim().max(BRIEF_LIMITS.company).default(""),
  about: z.string().trim().min(1).max(BRIEF_LIMITS.about),
  kind: z.enum(BRIEF_KINDS),
  /** Hidden from people. Only robots fill it in. */
  website: z.string().max(500).default(""),
});

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

/** A light brake per address, per server instance — not a full rate limiter. */
const tooMany = (address: string): boolean => {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (times.every((time) => now - time >= WINDOW_MS)) recent.delete(key);
  }
  const times = (recent.get(address) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(address, [...times, now]);
  return false;
};

export const POST = handle(async (req) => {
  const { website, ...brief } = briefSchema.parse(await req.json());
  // Robots are told it worked, so they do not try again.
  if (website) return { received: true };

  const address = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (tooMany(address)) {
    throw new ApiError(429, "busy", "Too many messages in a short time.");
  }

  const { CONTACT_ENDPOINT } = getServerEnv();
  if (!CONTACT_ENDPOINT) {
    // Never say "sent" for a message nobody will receive.
    if (process.env.NODE_ENV === "production") {
      console.error("[api/contact] CONTACT_ENDPOINT is not set; a message was refused.");
      throw new ApiError(503, "not_configured", "Messages cannot be delivered yet.");
    }
    return { received: true };
  }

  const upstream = await fetch(CONTACT_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(brief),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (!upstream?.ok) {
    throw new ApiError(502, "upstream_error", "Failed to deliver the message.");
  }
  return { received: true };
});
