import { NextResponse } from "next/server";

import { createContactSubmission } from "@/lib/contact-submissions";
import { sendMail } from "@/lib/mail";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

type ContactRequestBody = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  serviceInterest?: unknown;
  budget?: unknown;
  message?: unknown;
  website?: unknown;
};

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function applyRateLimit(key: string) {
  const now = Date.now();
  const current = rateLimitStore.get(key);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  rateLimitStore.set(key, current);
  return true;
}

function sanitizeText(value: unknown, maxLength = 4000) {
  if (typeof value !== "string") return "";

  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatField(value: string) {
  return value || "Not provided";
}

function buildEmailTemplate(data: {
  submissionId: string;
  name: string;
  email: string;
  company: string;
  serviceInterest: string;
  budget: string;
  message: string;
  timestamp: string;
}) {
  const rows = [
    ["Submission ID", data.submissionId],
    ["Full Name", data.name],
    ["Email Address", data.email],
    ["Company / Organization", data.company],
    ["Service Interest", data.serviceInterest],
    ["Project Budget", data.budget],
    ["Timestamp", data.timestamp],
  ];

  const rowMarkup = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding: 0 0 14px; color: #8fe8ff; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; vertical-align: top;">${escapeHtml(label)}</td>
          <td style="padding: 0 0 14px; color: #eef4ff; font-size: 14px; line-height: 1.7;">${escapeHtml(formatField(value))}</td>
        </tr>
      `,
    )
    .join("");

  const html = `
    <div style="margin: 0; padding: 32px 20px; background: #05060a; font-family: Arial, Helvetica, sans-serif; color: #eef4ff;">
      <div style="max-width: 720px; margin: 0 auto; border: 1px solid rgba(120, 150, 255, 0.18); border-radius: 24px; overflow: hidden; background: linear-gradient(180deg, rgba(9, 12, 28, 0.96) 0%, rgba(6, 9, 22, 0.98) 100%); box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);">
        <div style="padding: 28px 28px 20px; border-bottom: 1px solid rgba(120, 150, 255, 0.14); background: radial-gradient(circle at top right, rgba(27, 219, 255, 0.12), transparent 36%);">
          <div style="margin: 0 0 8px; color: #7bd8ff; font-size: 12px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase;">Tuntu Buntu Project Inquiry</div>
          <h1 style="margin: 0; color: #ffffff; font-size: 26px; line-height: 1.2;">New contact form submission</h1>
          <p style="margin: 12px 0 0; color: #a3afd3; font-size: 15px; line-height: 1.7;">A new inquiry was submitted through the Tuntu Buntu contact page.</p>
        </div>

        <div style="padding: 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
            <tbody>
              ${rowMarkup}
            </tbody>
          </table>

          <div style="margin-top: 10px; padding-top: 18px; border-top: 1px solid rgba(120, 150, 255, 0.14);">
            <div style="margin: 0 0 10px; color: #8fe8ff; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;">Message</div>
            <div style="padding: 16px 18px; border: 1px solid rgba(123, 216, 255, 0.16); border-radius: 18px; background: rgba(255, 255, 255, 0.03); color: #eef4ff; font-size: 14px; line-height: 1.8; white-space: pre-wrap;">${escapeHtml(
              data.message || "Not provided",
            )}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  const text = [
    "Tuntu Buntu Project Inquiry",
    "",
    `Submission ID: ${data.submissionId}`,
    `Full Name: ${formatField(data.name)}`,
    `Email Address: ${formatField(data.email)}`,
    `Company / Organization: ${formatField(data.company)}`,
    `Service Interest: ${formatField(data.serviceInterest)}`,
    `Project Budget: ${formatField(data.budget)}`,
    `Timestamp: ${formatField(data.timestamp)}`,
    "",
    "Message:",
    data.message || "Not provided",
  ].join("\n");

  return { html, text };
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);

  if (!applyRateLimit(clientIp)) {
    return NextResponse.json(
      { message: "Too many requests. Please wait a little and try again." },
      { status: 429 },
    );
  }

  try {
    const body = (await request.json()) as ContactRequestBody;

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const company = sanitizeText(body.company, 160);
    const serviceInterest = sanitizeText(body.serviceInterest, 120);
    const budget = sanitizeText(body.budget, 120);
    const message = sanitizeText(body.message, 5000);
    const website = sanitizeText(body.website, 200);
    const userAgent = sanitizeText(request.headers.get("user-agent"), 1000);

    if (website) {
      return NextResponse.json({ message: "Message received." });
    }

    if (!name) {
      return NextResponse.json({ message: "Please provide your name." }, { status: 400 });
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
    }

    if (!message) {
      return NextResponse.json({ message: "Please provide a short project message." }, { status: 400 });
    }

    const submission = await createContactSubmission({
      name,
      email,
      company,
      serviceInterest,
      budget,
      message,
      source: "contact_page",
      ipAddress: clientIp === "unknown" ? undefined : clientIp,
      userAgent,
    });

    const timestamp = submission.createdAt.toISOString();
    const subject = `New Tuntu Buntu Project Inquiry — ${serviceInterest || "General"}`;
    const emailTemplate = buildEmailTemplate({
      submissionId: submission.id,
      name,
      email,
      company,
      serviceInterest,
      budget,
      message,
      timestamp,
    });

    try {
      await sendMail({
        subject,
        html: emailTemplate.html,
        text: emailTemplate.text,
        replyTo: email,
      });
    } catch (emailError) {
      console.error("Contact submission email failed after database save", {
        error: emailError,
        submissionId: submission.id,
        clientIp,
      });

      return NextResponse.json(
        { message: "Your message was received successfully." },
        { status: 202 },
      );
    }

    return NextResponse.json({ message: "Your message was received successfully." });
  } catch (error) {
    console.error("Contact form email failed", {
      error,
      clientIp,
    });

    return NextResponse.json(
      { message: "We could not send your message right now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
