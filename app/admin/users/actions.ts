"use server";

import { UserRole, UserStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";

import {
  createUser as createUserRecord,
  deleteUserById as deleteUserRecord,
  getUserById,
  getUsers,
  type UserInput,
  updateUser as updateUserRecord,
} from "@/lib/users";

export { getUserById, getUsers };

export type UserActionState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    form?: string;
  };
  userId?: string;
};

export type DeleteUserActionState = {
  success: boolean;
  message: string;
};

const initialState: UserActionState = {
  success: false,
  message: "",
};

const initialDeleteState: DeleteUserActionState = {
  success: false,
  message: "",
};

function parseRole(value: string) {
  if (value === UserRole.EDITOR) {
    return UserRole.EDITOR;
  }

  if (value === UserRole.AUTHOR) {
    return UserRole.AUTHOR;
  }

  return UserRole.ADMIN;
}

function parseStatus(value: string) {
  if (value === UserStatus.INACTIVE) {
    return UserStatus.INACTIVE;
  }

  return UserStatus.ACTIVE;
}

export async function saveUserAction(
  _previousState: UserActionState = initialState,
  formData: FormData,
): Promise<UserActionState> {
  const id = formData.get("id")?.toString().trim() || undefined;
  const name = formData.get("name")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const password = formData.get("password")?.toString() || "";
  const confirmPassword = formData.get("confirmPassword")?.toString() || "";
  const avatar = formData.get("avatar")?.toString() || "";
  const role = parseRole(formData.get("role")?.toString() || UserRole.AUTHOR);
  const status = parseStatus(formData.get("status")?.toString() || UserStatus.ACTIVE);

  if (!name) {
    return {
      success: false,
      message: "Please add a name before saving.",
      errors: {
        name: "Name is required.",
      },
    };
  }

  if (!email) {
    return {
      success: false,
      message: "Please add an email before saving.",
      errors: {
        email: "Email is required.",
      },
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      success: false,
      message: "Please enter a valid email address.",
      errors: {
        email: "Enter a valid email address.",
      },
    };
  }

  if (!id && !password.trim()) {
    return {
      success: false,
      message: "Please add a password for the new user.",
      errors: {
        password: "Password is required for new users.",
      },
    };
  }

  if (password && password.length < 8) {
    return {
      success: false,
      message: "Passwords should be at least 8 characters long.",
      errors: {
        password: "Use at least 8 characters.",
      },
    };
  }

  if (password !== confirmPassword) {
    return {
      success: false,
      message: "Password confirmation does not match.",
      errors: {
        confirmPassword: "Passwords do not match.",
      },
    };
  }

  try {
    const payload: UserInput = {
      name,
      email,
      role,
      status,
      avatar,
      ...(password.trim() ? { password } : {}),
    };

    const user = id
      ? await updateUserRecord({ id, ...payload })
      : await createUserRecord({ ...payload, password });

    revalidatePath("/admin");
    revalidatePath("/admin/users");
    revalidatePath("/admin/users/new");
    revalidatePath(`/admin/users/${user.id}/edit`);

    return {
      success: true,
      message: id ? "User updated successfully." : "User created successfully.",
      userId: user.id,
    };
  } catch (error) {
    return {
      success: false,
      message: "Unable to save the user right now.",
      errors: {
        form: error instanceof Error ? error.message : "Unknown error while saving the user.",
      },
    };
  }
}

export async function deleteUserAction(
  _previousState: DeleteUserActionState = initialDeleteState,
  formData: FormData,
): Promise<DeleteUserActionState> {
  const id = formData.get("id")?.toString().trim();

  if (!id) {
    return {
      success: false,
      message: "Missing user id for deletion.",
    };
  }

  try {
    const result = await deleteUserRecord(id);

    revalidatePath("/admin");
    revalidatePath("/admin/users");
    revalidatePath(`/admin/users/${id}/edit`);

    return {
      success: result.success,
      message: result.message,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unable to delete the user right now.",
    };
  }
}
