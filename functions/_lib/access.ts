// Verifies a Cloudflare Access JWT (Cf-Access-Jwt-Assertion) with WebCrypto. Used when ACCESS_* env vars are set.
type Jwk = JsonWebKey & { kid: string };
let cache: { domain: string; keys: Jwk[]; at: number } | null = null;

const b64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function keysFor(domain: string): Promise<Jwk[]> {
  if (cache && cache.domain === domain && Date.now() - cache.at < 3600_000) return cache.keys;
  const res = await fetch(`https://${domain}/cdn-cgi/access/certs`);
  const { keys } = (await res.json()) as { keys: Jwk[] };
  cache = { domain, keys, at: Date.now() };
  return keys;
}

export async function verifyAccessJwt(token: string, teamDomain: string, aud: string): Promise<boolean> {
  try {
    const [h, p, s] = token.split(".");
    const header = JSON.parse(new TextDecoder().decode(b64url(h))) as { kid: string; alg: string };
    const payload = JSON.parse(new TextDecoder().decode(b64url(p))) as {
      aud: string | string[];
      exp: number;
      iss: string;
    };
    if (header.alg !== "RS256") return false;
    const jwk = (await keysFor(teamDomain)).find((k) => k.kid === header.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(s), new TextEncoder().encode(`${h}.${p}`));
    const auds = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    return valid && auds.includes(aud) && payload.exp * 1000 > Date.now() && payload.iss === `https://${teamDomain}`;
  } catch {
    return false;
  }
}
