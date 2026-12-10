import "server-only";

/**
 * Where website leads are emailed. Server-only, so these addresses never ship
 * in the page's JavaScript. LEAD_TO_EMAIL (comma-separated) overrides this list.
 */
export const defaultLeadRecipients = ["upperedgee2026@gmail.com", "upperedge1@yahoo.com"];

export function leadRecipients(): string[] {
  const env = process.env.LEAD_TO_EMAIL?.trim();
  return env ? env.split(",").map((s) => s.trim()).filter(Boolean) : defaultLeadRecipients;
}
