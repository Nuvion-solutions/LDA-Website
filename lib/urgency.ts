// Urgency calculation shared between the intake form (for the urgency
// banner) and the API route (for flagging lead urgency in the email).

import { differenceInDays } from "date-fns";

export type UrgencyTag =
  | "urgent-7-days"
  | "urgent-14-days"
  | "deadline-30-days"
  | "standard-lead";

type UrgencyInput = {
  primaryService?: string;
  // Tenant eviction response has a hard court deadline (10 court days after
  // service under CA AB 2347) — the main urgency driver on an eviction-only
  // site. Landlords aren't on the same statutory response clock.
  evictionResponseDeadline?: string;
};

/**
 * Returns the relevant deadline date (ISO yyyy-mm-dd), or null if the client
 * did not indicate one. On the eviction-only site this is the tenant's court
 * response deadline.
 */
export function getDeadlineDate(data: UrgencyInput): string | null {
  return data.evictionResponseDeadline || null;
}

export function daysUntil(dateStr: string | null): number | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return differenceInDays(parsed, new Date());
}

export function urgencyTagFor(days: number | null): UrgencyTag {
  if (days === null) return "standard-lead";
  // A date in the past isn't an upcoming deadline — don't flag it as urgent.
  if (days < 0) return "standard-lead";
  if (days <= 7) return "urgent-7-days";
  if (days <= 14) return "urgent-14-days";
  if (days <= 30) return "deadline-30-days";
  return "standard-lead";
}
