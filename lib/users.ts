import { hash } from "bcryptjs";
import { type Prisma, type User, UserRole, UserStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

const PASSWORD_SALT_ROUNDS = 12;

export type UserListItem = Pick<
  User,
  "id" | "name" | "email" | "role" | "status" | "avatar" | "createdAt" | "updatedAt"
>;

export type UserEditorRecord = Pick<
  User,
  "id" | "name" | "email" | "role" | "status" | "avatar" | "createdAt" | "updatedAt"
>;

export type UserInput = {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  password?: string;
};

function normalizeOptionalString(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

async function ensureUniqueEmail(email: string, userId?: string) {
  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existing && existing.id !== userId) {
    throw new Error("A user with that email already exists.");
  }
}

export async function hashPassword(password: string) {
  return hash(password, PASSWORD_SALT_ROUNDS);
}

export async function getUsers(query?: string) {
  const search = query?.trim();
  const where: Prisma.UserWhereInput = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  return prisma.user.findMany({
    where,
    orderBy: [{ createdAt: "asc" }],
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      avatar: true,
      createdAt: true,
      updatedAt: true,
    },
  }) satisfies Promise<UserListItem[]>;
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      avatar: true,
      createdAt: true,
      updatedAt: true,
    },
  }) satisfies Promise<UserEditorRecord | null>;
}

export async function createUser(input: UserInput & { password: string }) {
  const email = normalizeEmail(input.email);
  await ensureUniqueEmail(email);

  return prisma.user.create({
    data: {
      name: input.name.trim(),
      email,
      passwordHash: await hashPassword(input.password),
      role: input.role,
      status: input.status,
      avatar: normalizeOptionalString(input.avatar),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      avatar: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function updateUser(input: UserInput & { id: string }) {
  const email = normalizeEmail(input.email);
  await ensureUniqueEmail(email, input.id);

  const existing = await prisma.user.findUnique({
    where: { id: input.id },
    select: { id: true },
  });

  if (!existing) {
    throw new Error("User not found.");
  }

  const nextPasswordHash = input.password?.trim() ? await hashPassword(input.password) : undefined;

  return prisma.user.update({
    where: { id: input.id },
    data: {
      name: input.name.trim(),
      email,
      role: input.role,
      status: input.status,
      avatar: normalizeOptionalString(input.avatar),
      ...(nextPasswordHash ? { passwordHash: nextPasswordHash } : {}),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      status: true,
      avatar: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

async function countAdminUsers(excludeUserId?: string) {
  return prisma.user.count({
    where: {
      role: UserRole.ADMIN,
      ...(excludeUserId ? { NOT: { id: excludeUserId } } : {}),
    },
  });
}

export async function deleteUserById(id: string) {
  const existing = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      role: true,
      _count: {
        select: {
          posts: true,
        },
      },
    },
  });

  if (!existing) {
    return { success: false as const, notFound: true as const, message: "This user no longer exists." };
  }

  if (existing.role === UserRole.ADMIN) {
    const remainingAdmins = await countAdminUsers(existing.id);

    if (remainingAdmins === 0) {
      return {
        success: false as const,
        notFound: false as const,
        message: "You cannot delete the last ADMIN user.",
      };
    }
  }

  if (existing._count.posts > 0) {
    return {
      success: false as const,
      notFound: false as const,
      message: "This user still owns posts. Reassign or remove those posts before deleting the user.",
    };
  }

  await prisma.user.delete({
    where: { id },
  });

  return { success: true as const, notFound: false as const, message: "User deleted successfully." };
}
