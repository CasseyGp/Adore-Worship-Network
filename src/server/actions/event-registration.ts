"use server";

import { getEventTimeline } from "@/lib/events";
import type { FormState } from "@/lib/forms/types";
import { type EventField, INVITE_CODE_INVALID, INVITE_CODE_USED, validateEventRegistration } from "@/lib/forms/validation";
import { formatInviteCode } from "@/lib/invite-code";
import { adminRecipients, sendEmail } from "@/server/integrations/email";
import { renderNotification } from "@/server/email-template";
import { verifyInviteCode } from "@/server/invite-codes";
import { claimInviteCode, getInviteStore, releaseInviteCode } from "@/server/invite-redemptions";
import { guardSubmission } from "@/server/security";
import { formString, unavailableMessage } from "./shared";

export async function registerForEvent(
  _prev: FormState<EventField>,
  formData: FormData,
): Promise<FormState<EventField>> {
  const input = {
    inviteCode: formString(formData, "inviteCode", 40),
    fullName: formString(formData, "fullName", 120),
    email: formString(formData, "email", 254),
    phone: formString(formData, "phone", 30),
    consent: formData.get("consent") === "on",
    updates: formData.get("updates") === "on",
  };
  const values = { inviteCode: input.inviteCode, fullName: input.fullName, email: input.email, phone: input.phone, updates: input.updates ? "on" : "", consent: input.consent ? "on" : "" };

  const guard = await guardSubmission(formData, "event");
  if (!guard.ok) return { status: "error", values, message: guard.message };

  // Registration is only open while a gathering is upcoming — a stale tab can't reserve a past date.
  const { next: event } = await getEventTimeline();
  if (!event) {
    return { status: "error", values, message: "Registration has closed — there’s no upcoming gathering open right now. Please check the events page for new dates." };
  }

  // Invite only: without the signing secret no code can be checked, so registration stays closed.
  const secret = process.env.INVITE_CODE_SECRET ?? "";
  if (!secret) {
    console.error("[event-registration] INVITE_CODE_SECRET is not set — rejecting all registrations.");
    return { status: "unavailable", values, message: unavailableMessage("Event registration") };
  }

  const errors = validateEventRegistration(input);
  if (!errors.inviteCode && !verifyInviteCode(secret, event.slug, input.inviteCode)) {
    errors.inviteCode = INVITE_CODE_INVALID;
  }
  if (Object.keys(errors).length) {
    return { status: "invalid", errors, values, message: "Please check the highlighted fields." };
  }
  const inviteCode = formatInviteCode(input.inviteCode);

  // Single use: claim the code before anything is sent, so two people can't both get through.
  const store = getInviteStore();
  if (!store && process.env.NODE_ENV === "production") {
    console.error("[event-registration] Invite database (KV_REST_API_URL / KV_REST_API_TOKEN) is not configured — rejecting all registrations.");
    return { status: "unavailable", values, message: unavailableMessage("Event registration") };
  }
  if (!store) console.warn("[event-registration] No invite database in development — codes are NOT single-use locally.");
  if (store) {
    let claimed: boolean;
    try {
      claimed = await claimInviteCode(store, event.slug, inviteCode, { name: input.fullName, email: input.email, at: new Date().toISOString() });
    } catch (err) {
      console.error("[event-registration] Could not reach the invite database:", err);
      return { status: "error", values, message: "We couldn’t check your invite code just now. Your details are still here — please try again shortly." };
    }
    if (!claimed) {
      return { status: "invalid", errors: { inviteCode: INVITE_CODE_USED }, values, message: "Please check the highlighted fields." };
    }
  }

  const { text, html } = renderNotification({
    kind: "Event registration",
    title: `${event.name} — place reserved by ${input.fullName}`,
    rows: [
      { label: "Event", value: `${event.title}, ${event.dateLabel}, ${[event.timeLabel, event.timeNote.toLowerCase()].filter(Boolean).join(" ")}` },
      { label: "Venue", value: event.venue ? `${event.venue}, ${event.address?.full ?? ""}`.trim() : "To be announced" },
      { label: "Invite code", value: inviteCode },
      { label: "Full name", value: input.fullName },
      { label: "Email", value: input.email },
      { label: "Phone", value: input.phone },
      { label: "Registration consent", value: "Yes" },
      { label: "Future Adore updates", value: input.updates ? "Yes, opted in" : "No" },
    ],
    note: "This is an event reservation only — it is not a member or outreach registration. Invite codes are single-use: this code is now marked as used and cannot register anyone else.",
  });

  const result = await sendEmail({
    to: adminRecipients(),
    subject: `[Event registration] ${event.name} — ${input.fullName}`,
    replyTo: input.email,
    text,
    html,
  });

  if (!result.ok) {
    // Nothing reached the team, so give the code back for the guest to try again.
    if (store) await releaseInviteCode(store, event.slug, inviteCode).catch((err) => console.error("[event-registration] Could not release invite code:", err));
    if (result.reason === "failed") {
      return { status: "error", values, message: "We couldn’t send your registration just now. Your details are still here — please try again shortly." };
    }
    return { status: "unavailable", values, message: unavailableMessage("Event registration") };
  }

  return {
    status: "accepted",
    message: `Thank you — your place request for ${event.name} has been received by the team. We’ll be in touch by email with any further details.`,
  };
}
