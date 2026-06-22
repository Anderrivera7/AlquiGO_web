const SESSION_MESSAGE = "alquigo-admin";

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyAdminSessionEdge(
  session: string | undefined,
): Promise<boolean> {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret || !session) return false;

  const expected = await hmacSha256Hex(secret, SESSION_MESSAGE);
  return session === expected;
}

export { SESSION_MESSAGE };
