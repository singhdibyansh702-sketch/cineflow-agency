import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  description?: string;
  referenceLinks?: string;
  website?: string; // honeypot
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept to avoid tipping off bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your enquiry has been received.",
      });
    }

    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const service = (body.service || "").trim();
    const budget = (body.budget || "").trim();
    const description = (body.description || "").trim();
    const referenceLinks = (body.referenceLinks || "").trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (phone.replace(/[^\d+]/g, "").length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (!service || !budget) {
      return NextResponse.json(
        { error: "Please select a service and budget range." },
        { status: 400 }
      );
    }

    if (description.length < 20) {
      return NextResponse.json(
        { error: "Project description must be at least 20 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "Cineflowstudio01@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "CineFlow <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet (missing RESEND_API_KEY). Please reach us directly on WhatsApp at +91 7977824229 or email Cineflowstudio01@gmail.com.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const htmlContent = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #171717; max-width: 640px; margin: 0 auto; padding: 24px;">
        <h2 style="margin: 0 0 16px; font-size: 22px; border-bottom: 1px solid #e5dec9; padding-bottom: 12px;">
          New CineFlow Project Enquiry
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #5c574f; width: 150px;"><strong>Full Name</strong></td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #5c574f;"><strong>Email</strong></td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #5c574f;"><strong>Phone / WhatsApp</strong></td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #5c574f;"><strong>Service</strong></td><td style="padding: 8px 0;">${escapeHtml(service)}</td></tr>
          <tr><td style="padding: 8px 0; color: #5c574f;"><strong>Budget Range</strong></td><td style="padding: 8px 0;">${escapeHtml(budget)}</td></tr>
          ${
            referenceLinks
              ? `<tr><td style="padding: 8px 0; color: #5c574f;"><strong>Reference Links</strong></td><td style="padding: 8px 0;">${escapeHtml(referenceLinks)}</td></tr>`
              : ""
          }
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f5f0e8; border-radius: 8px;">
          <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #8c7a5b;">
            <strong>Project Description</strong>
          </p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(description)}</p>
        </div>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[CineFlow Enquiry] ${service} — ${fullName}`,
      html: htmlContent,
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your enquiry at the moment. Please contact us via WhatsApp or email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your enquiry has been sent to CineFlow — we will respond shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please check your form entries." },
      { status: 400 }
    );
  }
}
