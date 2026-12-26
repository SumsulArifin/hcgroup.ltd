/**
 * Submission delivery.
 *
 * The Group's forms post here. Delivery is configured with environment
 * variables so the site can be deployed before a mail provider is chosen:
 *
 *   CONTACT_WEBHOOK_URL  — if set, each submission is POSTed to this URL as
 *                          JSON (e.g. a Zapier / Make / n8n / CRM endpoint).
 *
 * When no webhook is configured the submission is recorded in the server log
 * and the visitor is still shown the Group's direct email and phone number,
 * so no enquiry is silently lost.
 */

export type SubmissionKind = "contact" | "career" | "cooperation";

export async function deliverSubmission(
  kind: SubmissionKind,
  payload: Record<string, unknown>,
) {
  const record = {
    kind,
    receivedAt: new Date().toISOString(),
    ...payload,
  };

  const webhook = process.env.CONTACT_WEBHOOK_URL;

  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });
    if (!res.ok) {
      throw new Error(`Webhook responded ${res.status}`);
    }
    return { delivered: "webhook" as const };
  }

  console.info(`[hcgroup] ${kind} submission`, record);
  return { delivered: "logged" as const };
}
