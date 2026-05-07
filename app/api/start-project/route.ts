import { NextResponse } from "next/server";

import { sendMail } from "@/lib/mail";
import { createProjectRequest } from "@/lib/project-requests";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

type StartProjectRequestBody = {
  fullName?: unknown;
  email?: unknown;
  company?: unknown;
  projectTitle?: unknown;
  projectType?: unknown;
  projectDescription?: unknown;
  mainGoal?: unknown;
  timeline?: unknown;
  budgetRange?: unknown;
  existingUrl?: unknown;
  featuresNeeded?: unknown;
  currentChallenges?: unknown;
  preferredTechStack?: unknown;
  referralSource?: unknown;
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

function isLikelyUrl(value: string) {
  if (!value) return true;

  try {
    const parsed = new URL(value.startsWith("http://") || value.startsWith("https://") ? value : `https://${value}`);
    return Boolean(parsed.hostname);
  } catch {
    return false;
  }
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
  requestId: string;
  fullName: string;
  email: string;
  company: string;
  projectTitle: string;
  projectType: string;
  projectDescription: string;
  mainGoal: string;
  timeline: string;
  budgetRange: string;
  existingUrl: string;
  featuresNeeded: string;
  currentChallenges: string;
  preferredTechStack: string;
  referralSource: string;
  timestamp: string;
}) {
  const rows = [
    ["Request ID", data.requestId],
    ["Full Name", data.fullName],
    ["Email Address", data.email],
    ["Company / Organization", data.company],
    ["Project Title", data.projectTitle],
    ["Project Type", data.projectType],
    ["Timeline", data.timeline],
    ["Budget Range", data.budgetRange],
    ["Existing Website or App URL", data.existingUrl],
    ["Preferred Tech Stack", data.preferredTechStack],
    ["Referral Source", data.referralSource],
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

  const contentBlock = (label: string, value: string) => `
    <div style="margin-top: 16px; padding-top: 18px; border-top: 1px solid rgba(120, 150, 255, 0.14);">
      <div style="margin: 0 0 10px; color: #8fe8ff; font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;">${escapeHtml(label)}</div>
      <div style="padding: 16px 18px; border: 1px solid rgba(123, 216, 255, 0.16); border-radius: 18px; background: rgba(255, 255, 255, 0.03); color: #eef4ff; font-size: 14px; line-height: 1.8; white-space: pre-wrap;">${escapeHtml(
        value || "Not provided",
      )}</div>
    </div>
  `;

  const html = `
    <div style="margin: 0; padding: 32px 20px; background: #05060a; font-family: Arial, Helvetica, sans-serif; color: #eef4ff;">
      <div style="max-width: 760px; margin: 0 auto; border: 1px solid rgba(120, 150, 255, 0.18); border-radius: 24px; overflow: hidden; background: linear-gradient(180deg, rgba(9, 12, 28, 0.96) 0%, rgba(6, 9, 22, 0.98) 100%); box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);">
        <div style="padding: 28px 28px 20px; border-bottom: 1px solid rgba(120, 150, 255, 0.14); background: radial-gradient(circle at top right, rgba(27, 219, 255, 0.12), transparent 36%);">
          <div style="margin: 0 0 8px; color: #7bd8ff; font-size: 12px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase;">Tuntu Buntu Project Request</div>
          <h1 style="margin: 0; color: #ffffff; font-size: 26px; line-height: 1.2;">New start project submission</h1>
          <p style="margin: 12px 0 0; color: #a3afd3; font-size: 15px; line-height: 1.7;">A new project request was submitted through the start project page.</p>
        </div>

        <div style="padding: 28px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
            <tbody>
              ${rowMarkup}
            </tbody>
          </table>

          ${contentBlock("Project Description", data.projectDescription)}
          ${contentBlock("Main Goal", data.mainGoal)}
          ${contentBlock("Features Needed", data.featuresNeeded)}
          ${contentBlock("Current Challenges", data.currentChallenges)}
        </div>
      </div>
    </div>
  `;

  const text = [
    "Tuntu Buntu Project Request",
    "",
    `Request ID: ${data.requestId}`,
    `Full Name: ${formatField(data.fullName)}`,
    `Email Address: ${formatField(data.email)}`,
    `Company / Organization: ${formatField(data.company)}`,
    `Project Title: ${formatField(data.projectTitle)}`,
    `Project Type: ${formatField(data.projectType)}`,
    `Timeline: ${formatField(data.timeline)}`,
    `Budget Range: ${formatField(data.budgetRange)}`,
    `Existing Website or App URL: ${formatField(data.existingUrl)}`,
    `Preferred Tech Stack: ${formatField(data.preferredTechStack)}`,
    `Referral Source: ${formatField(data.referralSource)}`,
    `Timestamp: ${formatField(data.timestamp)}`,
    "",
    "Project Description:",
    data.projectDescription || "Not provided",
    "",
    "Main Goal:",
    data.mainGoal || "Not provided",
    "",
    "Features Needed:",
    data.featuresNeeded || "Not provided",
    "",
    "Current Challenges:",
    data.currentChallenges || "Not provided",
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
    const body = (await request.json()) as StartProjectRequestBody;

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const company = sanitizeText(body.company, 160);
    const projectTitle = sanitizeText(body.projectTitle, 180);
    const projectType = sanitizeText(body.projectType, 120);
    const projectDescription = sanitizeText(body.projectDescription, 7000);
    const mainGoal = sanitizeText(body.mainGoal, 5000);
    const timeline = sanitizeText(body.timeline, 120);
    const budgetRange = sanitizeText(body.budgetRange, 120);
    const existingUrl = sanitizeText(body.existingUrl, 240);
    const featuresNeeded = sanitizeText(body.featuresNeeded, 5000);
    const currentChallenges = sanitizeText(body.currentChallenges, 5000);
    const preferredTechStack = sanitizeText(body.preferredTechStack, 240);
    const referralSource = sanitizeText(body.referralSource, 240);
    const website = sanitizeText(body.website, 200);
    const userAgent = sanitizeText(request.headers.get("user-agent"), 1000);

    if (website) {
      return NextResponse.json({ message: "Project request received." });
    }

    if (!fullName) {
      return NextResponse.json({ message: "Please provide your full name." }, { status: 400 });
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
    }

    if (!projectTitle) {
      return NextResponse.json({ message: "Please provide a project title." }, { status: 400 });
    }

    if (!projectType) {
      return NextResponse.json({ message: "Please select a project type." }, { status: 400 });
    }

    if (!projectDescription) {
      return NextResponse.json({ message: "Please describe the project." }, { status: 400 });
    }

    if (!mainGoal) {
      return NextResponse.json({ message: "Please share the main goal." }, { status: 400 });
    }

    if (!timeline) {
      return NextResponse.json({ message: "Please select a timeline." }, { status: 400 });
    }

    if (!budgetRange) {
      return NextResponse.json({ message: "Please select a budget range." }, { status: 400 });
    }

    if (existingUrl && !isLikelyUrl(existingUrl)) {
      return NextResponse.json({ message: "Please provide a valid website or app URL." }, { status: 400 });
    }

    const submission = await createProjectRequest({
      fullName,
      email,
      company,
      projectTitle,
      projectType,
      projectDescription,
      mainGoal,
      timeline,
      budgetRange,
      existingUrl,
      featuresNeeded,
      currentChallenges,
      preferredTechStack,
      referralSource,
      source: "start_project_page",
      ipAddress: clientIp === "unknown" ? undefined : clientIp,
      userAgent,
    });

    const timestamp = submission.createdAt.toISOString();
    const subject = `New Tuntu Buntu Project Request - ${projectType || "General"}`;
    const emailTemplate = buildEmailTemplate({
      requestId: submission.id,
      fullName,
      email,
      company,
      projectTitle,
      projectType,
      projectDescription,
      mainGoal,
      timeline,
      budgetRange,
      existingUrl,
      featuresNeeded,
      currentChallenges,
      preferredTechStack,
      referralSource,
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
      console.error("Project request email failed after database save", {
        error: emailError,
        submissionId: submission.id,
        clientIp,
      });

      return NextResponse.json(
        { message: "Your project request was received successfully." },
        { status: 202 },
      );
    }

    return NextResponse.json({ message: "Your project request was received successfully." });
  } catch (error) {
    console.error("Start project request failed", {
      error,
      clientIp,
    });

    return NextResponse.json(
      { message: "We could not submit your project request right now. Please try again in a moment." },
      { status: 500 },
    );
  }
}
