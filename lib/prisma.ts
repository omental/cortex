import { PrismaClient } from "@prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

function hasExpectedDelegates(client: PrismaClient) {
  const prismaWithDelegates = client as PrismaClient & {
    post?: unknown;
    project?: unknown;
    invoice?: unknown;
    invoiceLineItem?: unknown;
    invoicePayment?: unknown;
    contactSubmission?: unknown;
    siteSettings?: unknown;
    globalSeoSettings?: unknown;
    user?: unknown;
  };

  return Boolean(
      prismaWithDelegates.post &&
      prismaWithDelegates.project &&
      prismaWithDelegates.invoice &&
      prismaWithDelegates.invoiceLineItem &&
      prismaWithDelegates.invoicePayment &&
      prismaWithDelegates.contactSubmission &&
      prismaWithDelegates.siteSettings &&
      prismaWithDelegates.globalSeoSettings &&
      prismaWithDelegates.user,
  );
}

const cachedPrisma = globalThis.prisma;

function createPrismaClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
}

function getPrismaClient() {
  const current = globalThis.prisma;

  if (current && hasExpectedDelegates(current)) {
    return current;
  }

  const nextClient =
    cachedPrisma && hasExpectedDelegates(cachedPrisma) ? cachedPrisma : createPrismaClient();

  if (process.env.NODE_ENV !== "production") {
    globalThis.prisma = nextClient;
  }

  return nextClient;
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, client);

    return typeof value === "function" ? value.bind(client) : value;
  },
});
