export interface Env {
  DB: D1Database;
  /** Random secret mixed into the IP hash (rate limiting). */
  IP_SALT?: string;
  /** Bearer token for /api/admin/* until Cloudflare Access is set up. Delete it to disable the fallback. */
  ADMIN_TOKEN?: string;
  /** e.g. "yourteam.cloudflareaccess.com" */
  ACCESS_TEAM_DOMAIN?: string;
  /** Access application AUD tag. */
  ACCESS_AUD?: string;
}
