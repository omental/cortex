"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { loginAction, type LoginActionState } from "@/app/login/actions";

const initialState: LoginActionState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Signing in..." : "Sign in"}
    </button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form action={formAction} className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.35)] sm:p-10">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Sign in</p>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Welcome back</h2>
        <p className="text-sm leading-7 text-slate-600">
          Use your Tuntubuntu account to access the admin workspace.
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="login-email" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
          {state.errors?.email ? <p className="mt-2 text-sm text-rose-600">{state.errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="login-password" className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
          />
          {state.errors?.password ? <p className="mt-2 text-sm text-rose-600">{state.errors.password}</p> : null}
        </div>
      </div>

      <div className="mt-8 space-y-3">
        <SubmitButton />
        {state.errors?.form ? <p className="text-sm text-rose-600">{state.errors.form}</p> : null}
      </div>
    </form>
  );
}
