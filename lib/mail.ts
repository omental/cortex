import nodemailer from "nodemailer";

type RequiredMailEnvKey =
  | "SMTP_HOST"
  | "SMTP_PORT"
  | "SMTP_USER"
  | "SMTP_PASS"
  | "SMTP_FROM"
  | "CONTACT_TO";

type MailPayload = {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

let transporter: nodemailer.Transporter | null = null;

function getRequiredEnv(name: RequiredMailEnvKey) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required mail environment variable: ${name}`);
  }

  return value;
}

function getMailConfig() {
  const host = getRequiredEnv("SMTP_HOST");
  const portValue = getRequiredEnv("SMTP_PORT");
  const port = Number.parseInt(portValue, 10);

  if (!Number.isFinite(port) || port <= 0) {
    throw new Error(`Invalid SMTP_PORT value: ${portValue}`);
  }

  return {
    host,
    port,
    user: getRequiredEnv("SMTP_USER"),
    pass: getRequiredEnv("SMTP_PASS"),
    from: getRequiredEnv("SMTP_FROM"),
    to: getRequiredEnv("CONTACT_TO"),
  };
}

function createTransporter() {
  const config = getMailConfig();

  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: false,
    requireTLS: true,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    tls: {
      minVersion: "TLSv1.2",
      rejectUnauthorized: true,
    },
  });
}

function getTransporter() {
  if (!transporter) {
    transporter = createTransporter();
  }

  return transporter;
}

export async function sendMail(payload: MailPayload) {
  const config = getMailConfig();
  const activeTransporter = getTransporter();

  return activeTransporter.sendMail({
    from: config.from,
    to: config.to,
    subject: payload.subject,
    html: payload.html,
    text: payload.text,
    replyTo: payload.replyTo,
  });
}
