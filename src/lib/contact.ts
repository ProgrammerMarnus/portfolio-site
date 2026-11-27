/**
 * Contact-form rules, kept free of React so they can be unit tested.
 * The same limits are enforced again by CHECK constraints in
 * supabase/0002 + 0003 — this file is the friendly first line, not the
 * security boundary.
 */

/** Submits faster than this after the form appears are treated as bots. */
export const MIN_FILL_MS = 3000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactInput = { name: string; email: string; message: string };

export type ContactResult =
  | { ok: true; value: ContactInput }
  | { ok: false; error: string };

export function validateContact(input: ContactInput): ContactResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: "Please use a name between 2 and 100 characters." };
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: "Please use a valid email address." };
  }
  if (message.length < 10 || message.length > 5000) {
    return { ok: false, error: "Messages are 10–5000 characters." };
  }
  return { ok: true, value: { name, email, message } };
}

/** Honeypot filled, or submitted inhumanly fast. */
export function isLikelyBot(signals: {
  honeypot: string;
  elapsedMs: number;
}): boolean {
  return signals.honeypot.trim().length > 0 || signals.elapsedMs < MIN_FILL_MS;
}

/** Maps a Supabase insert error to text a visitor can act on. */
export function errorMessageFor(error: { message: string }): string {
  if (error.message.includes("rate_limited")) {
    return "Too many messages in a short time — please wait a few minutes and try again.";
  }
  return "That didn't go through — please try again, or email me directly.";
}
