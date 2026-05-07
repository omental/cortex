"use client";

import { useActionState, useEffect, useState } from "react";
import { type UserRole, type UserStatus } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { saveUserAction, type UserActionState } from "@/app/admin/users/actions";
import { AdminPageHeader } from "@/components/admin/layout/admin-page-header";
import { DeleteUserButton } from "@/components/admin/users/delete-user-button";

type UserFormProps = {
  mode: "new" | "edit";
  title: string;
  description: string;
  values: {
    id?: string;
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    avatar: string | null;
  };
};

const initialState: UserActionState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Saving..." : "Save user"}
    </button>
  );
}

function Field({
  label,
  htmlFor,
  children,
  description,
}: Readonly<{
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  description?: string;
}>) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
        {label}
      </label>
      {children}
      {description ? <p className="mt-2 text-sm text-slate-500">{description}</p> : null}
    </div>
  );
}

export function UserForm({ mode, title, description, values }: UserFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(saveUserAction, initialState);
  const [name, setName] = useState(values.name);
  const [email, setEmail] = useState(values.email);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>(values.role);
  const [status, setStatus] = useState<UserStatus>(values.status);
  const [avatar, setAvatar] = useState(values.avatar ?? "");

  useEffect(() => {
    if (state.success && state.userId && mode === "new") {
      router.replace(`/admin/users/${state.userId}/edit`);
      router.refresh();
      return;
    }

    if (state.success) {
      router.refresh();
    }
  }, [mode, router, state.success, state.userId]);

  return (
    <div>
      <AdminPageHeader eyebrow={mode === "new" ? "Users" : "Editing"} title={title} description={description} />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        {mode === "edit" && values.id ? (
          <DeleteUserButton userId={values.id} userName={name || values.name} redirectTo="/admin/users" variant="danger" />
        ) : null}
      </div>

      <form action={formAction} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <input type="hidden" name="id" value={values.id ?? ""} />

        <div className="grid gap-6 lg:grid-cols-2">
          <Field label="Name" htmlFor="user-name">
            <input
              id="user-name"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
            {state.errors?.name ? <p className="mt-2 text-sm text-rose-600">{state.errors.name}</p> : null}
          </Field>

          <Field label="Email" htmlFor="user-email">
            <input
              id="user-email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
            {state.errors?.email ? <p className="mt-2 text-sm text-rose-600">{state.errors.email}</p> : null}
          </Field>

          <Field
            label={mode === "new" ? "Password" : "New password"}
            htmlFor="user-password"
            description={mode === "edit" ? "Leave blank to keep the current password hash unchanged." : undefined}
          >
            <input
              id="user-password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
            {state.errors?.password ? <p className="mt-2 text-sm text-rose-600">{state.errors.password}</p> : null}
          </Field>

          <Field label="Confirm password" htmlFor="user-confirm-password">
            <input
              id="user-confirm-password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
            {state.errors?.confirmPassword ? <p className="mt-2 text-sm text-rose-600">{state.errors.confirmPassword}</p> : null}
          </Field>

          <Field label="Role" htmlFor="user-role">
            <select
              id="user-role"
              name="role"
              value={role}
              onChange={(event) => setRole(event.target.value as UserRole)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option value="ADMIN">ADMIN</option>
              <option value="EDITOR">EDITOR</option>
              <option value="AUTHOR">AUTHOR</option>
            </select>
          </Field>

          <Field label="Status" htmlFor="user-status">
            <select
              id="user-status"
              name="status"
              value={status}
              onChange={(event) => setStatus(event.target.value as UserStatus)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>
          </Field>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
          <Field label="Avatar URL" htmlFor="user-avatar" description="Optional URL for future author or profile surfaces.">
            <input
              id="user-avatar"
              name="avatar"
              value={avatar}
              onChange={(event) => setAvatar(event.target.value)}
              placeholder="https://example.com/avatar.jpg"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
            />
          </Field>

          <div className="overflow-hidden rounded-[24px] border border-dashed border-slate-300 bg-slate-50">
            {avatar ? (
              <div className="flex h-full items-center justify-center p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatar} alt={`${name || "User"} avatar`} className="h-24 w-24 rounded-full object-cover" />
              </div>
            ) : (
              <div className="flex h-full items-center justify-center px-4 py-10 text-center text-sm text-slate-500">Avatar preview</div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <SubmitButton />
          {state.message ? <p className={`text-sm ${state.success ? "text-emerald-700" : "text-rose-600"}`}>{state.message}</p> : null}
          {state.errors?.form ? <p className="text-sm text-rose-600">{state.errors.form}</p> : null}
        </div>
      </form>
    </div>
  );
}
