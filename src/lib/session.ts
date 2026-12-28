// Edge-safe session helpers (used by proxy.ts and server code).

export const SESSION_COOKIE = "tumbi_admin";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

const enc = new TextEncoder();

// Without a configured secret in production, sessions only survive within one server instance.
const ephemeralSecret = `${crypto.randomUUID()}${crypto.randomUUID()}`;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production") {
    console.warn("[tumbi] SESSION_SECRET is missing or shorter than 16 chars — admin logins will not persist.");
    return ephemeralSecret;
  }
  return "tumbi-dev-secret-change-me-please";
}

const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

async function hmac(data: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

export async function signSession() {
  const payload = b64url(enc.encode(JSON.stringify({ exp: Date.now() + SESSION_MAX_AGE * 1000 })));
  return `${payload}.${await hmac(payload)}`;
}

export async function verifySessionToken(token: string | undefined) {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = await hmac(payload);
  if (expected.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff !== 0) return false;
  try {
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const { exp } = JSON.parse(json) as { exp: number };
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

export async function passwordMatches(input: string) {
  const configured =
    process.env.ADMIN_PASSWORD ?? (process.env.NODE_ENV === "production" ? "" : "tumbi-admin");
  if (!configured) return false;
  const [a, b] = await Promise.all([hmac(input), hmac(configured)]);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.min(a.length, b.length); i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
