"use server";

import { redirect } from "next/navigation";

import { authenticateUser, clearUserSession, createUserSession } from "@/lib/auth";

export type LoginActionState = {
  success: boolean;
  message: string;
  errors?: {
    email?: string;
    password?: string;
    form?: string;
  };
};

const initialState: LoginActionState = {
  success: false,
  message: "",
};

export async function loginAction(
  _previousState: LoginActionState = initialState,
  formData: FormData,
): Promise<LoginActionState> {
  const email = formData.get("email")?.toString().trim() || "";
  const password = formData.get("password")?.toString() || "";

  if (!email) {
    return {
      success: false,
      message: "Please enter your email.",
      errors: {
        email: "Email is required.",
      },
    };
  }

  if (!password) {
    return {
      success: false,
      message: "Please enter your password.",
      errors: {
        password: "Password is required.",
      },
    };
  }

  const user = await authenticateUser(email, password);

  if (!user) {
    return {
      success: false,
      message: "Invalid credentials or inactive account.",
      errors: {
        form: "Invalid credentials or inactive account.",
      },
    };
  }

  await createUserSession(user.id);
  redirect("/admin");
}

export async function logoutAction() {
  await clearUserSession();
  redirect("/login");
}
