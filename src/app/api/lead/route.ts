import { NextRequest, NextResponse } from "next/server";
import { FILE_MIX_OPTIONS, LEAD_ROLES, LEAD_TIERS } from "@/lib/lead-tiers";

interface LeadPayload {
  email?: unknown;
  role?: unknown;
  fileMix?: unknown;
  tier?: unknown;
  website?: unknown;
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  referrer?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: NextRequest) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Silent accept for honeypot bot submissions
  const honeypot = sanitizeText(body.website, 120);
  if (honeypot) {
    return NextResponse.json({ ok: true, mode: "accepted" });
  }

  const email = sanitizeText(body.email, 254);
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid work email address." },
      { status: 400 }
    );
  }

  const role = sanitizeText(body.role, 80);
  if (!LEAD_ROLES.includes(role as (typeof LEAD_ROLES)[number])) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid role." },
      { status: 400 }
    );
  }

  const rawMix = Array.isArray(body.fileMix) ? body.fileMix : [];
  const fileMix = rawMix
    .map((item) => sanitizeText(item, 80))
    .filter((item) =>
      FILE_MIX_OPTIONS.includes(item as (typeof FILE_MIX_OPTIONS)[number])
    );

  if (fileMix.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Please select at least one primary file mix." },
      { status: 400 }
    );
  }

  const tier = sanitizeText(body.tier, 80);
  if (!LEAD_TIERS.includes(tier as (typeof LEAD_TIERS)[number])) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid evaluation tier." },
      { status: 400 }
    );
  }

  const utmSource = sanitizeText(body.utm_source, 120);
  const utmMedium = sanitizeText(body.utm_medium, 120);
  const utmCampaign = sanitizeText(body.utm_campaign, 120);
  const referrer = sanitizeText(body.referrer, 300);

  const contactFallback =
    process.env.LEAD_TO_EMAIL ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "hello@1st-dollar.com";

  const textBody = [
    `New 1st-Dollar (SKU A) Lead`,
    ``,
    `Work Email: ${email}`,
    `Role: ${role}`,
    `Primary File Mix: ${fileMix.join(", ")}`,
    `Selected Tier: ${tier}`,
    ``,
    `Attribution`,
    `utm_source: ${utmSource || "(none)"}`,
    `utm_medium: ${utmMedium || "(none)"}`,
    `utm_campaign: ${utmCampaign || "(none)"}`,
    `referrer: ${referrer || "(none)"}`,
  ].join("\n");

  const mailtoUrl = `mailto:${encodeURIComponent(contactFallback)}?subject=${encodeURIComponent(
    `[1st-Dollar] ${tier}`
  )}&body=${encodeURIComponent(textBody)}`;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const leadToEmail = process.env.LEAD_TO_EMAIL?.trim();

  if (resendApiKey && leadToEmail) {
    const htmlBody = `
      <div style="font-family: ui-sans-serif, system-ui, sans-serif; color: #0F172A; line-height: 1.5;">
        <h2 style="margin: 0 0 12px; color: #1E3A8A;">New 1st-Dollar (SKU A) Lead</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
          <tr><td style="padding: 6px 8px; border: 1px solid #E2E8F0;"><strong>Work Email</strong></td><td style="padding: 6px 8px; border: 1px solid #E2E8F0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 8px; border: 1px solid #E2E8F0;"><strong>Role</strong></td><td style="padding: 6px 8px; border: 1px solid #E2E8F0;">${escapeHtml(role)}</td></tr>
          <tr><td style="padding: 6px 8px; border: 1px solid #E2E8F0;"><strong>Primary File Mix</strong></td><td style="padding: 6px 8px; border: 1px solid #E2E8F0;">${escapeHtml(fileMix.join(", "))}</td></tr>
          <tr><td style="padding: 6px 8px; border: 1px solid #E2E8F0;"><strong>Selected Tier</strong></td><td style="padding: 6px 8px; border: 1px solid #E2E8F0;">${escapeHtml(tier)}</td></tr>
          <tr><td style="padding: 6px 8px; border: 1px solid #E2E8F0;"><strong>UTM Source / Medium / Campaign</strong></td><td style="padding: 6px 8px; border: 1px solid #E2E8F0;">${escapeHtml([utmSource || "-", utmMedium || "-", utmCampaign || "-"].join(" / "))}</td></tr>
          <tr><td style="padding: 6px 8px; border: 1px solid #E2E8F0;"><strong>Referrer</strong></td><td style="padding: 6px 8px; border: 1px solid #E2E8F0;">${escapeHtml(referrer || "-")}</td></tr>
        </table>
      </div>
    `;

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "1st-Dollar Leads <onboarding@resend.dev>",
          to: [leadToEmail],
          reply_to: email,
          subject: `[1st-Dollar Lead] ${tier} — ${email}`,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({ ok: true, mode: "resend" });
      }

      const errorText = await resendRes.text();
      console.error("[1st-Dollar Lead] Resend delivery failed:", resendRes.status, errorText);
      return NextResponse.json({
        ok: true,
        mode: "mailto_fallback",
        mailtoUrl,
      });
    } catch (error) {
      console.error("[1st-Dollar Lead] Resend request error:", error);
      return NextResponse.json({
        ok: true,
        mode: "mailto_fallback",
        mailtoUrl,
      });
    }
  }

  console.info(
    "[1st-Dollar Lead]",
    JSON.stringify({
      email,
      role,
      fileMix,
      tier,
      utm_source: utmSource || undefined,
      utm_medium: utmMedium || undefined,
      utm_campaign: utmCampaign || undefined,
      referrer: referrer || undefined,
    })
  );

  return NextResponse.json({
    ok: true,
    mode: "mailto_fallback",
    mailtoUrl,
  });
}
