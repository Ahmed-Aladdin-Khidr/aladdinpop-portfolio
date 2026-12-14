/** A completed response is not evidence of a disk save or a reader opening it. */
export async function receiveVerifiedCv(
  release: { href: string; bytes: number; sha256: string },
  signal: AbortSignal,
): Promise<ArrayBuffer> {
  const response = await fetch(release.href, { signal, credentials: "same-origin" });
  if (response.status !== 200 || !response.headers.get("content-type")?.toLowerCase().startsWith("application/pdf")) {
    throw new Error("CV response was not a complete PDF");
  }
  const bytes = await response.arrayBuffer();
  if (signal.aborted || bytes.byteLength !== release.bytes) throw new Error("CV transfer was incomplete");
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  if (signal.aborted || hash !== release.sha256) throw new Error("CV integrity check failed");
  return bytes;
}
