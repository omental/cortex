import { redirect } from "next/navigation";

import { LoginForm } from "@/components/auth/login-form";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage() {
  const currentUser = await getCurrentUser();

  if (currentUser) {
    redirect("/admin");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.14),transparent_30%)]" />
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-20 sm:px-8 lg:px-12">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_480px] lg:items-center">
          <section className="hidden space-y-6 lg:block">
            <span className="inline-flex rounded-full border border-slate-200 bg-white/90 px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm">
              Tuntubuntu Admin
            </span>
            <h1 className="max-w-xl text-5xl font-semibold tracking-tight text-slate-950">
              Log in to manage content, projects, users, and site settings.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              This secure admin foundation uses the existing User model, hashed passwords, and server-side session cookies.
            </p>
          </section>

          <LoginForm />
        </div>
      </div>
    </main>
  );
}
