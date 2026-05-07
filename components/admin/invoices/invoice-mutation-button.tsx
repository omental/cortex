"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { mutateInvoiceAction, type InvoiceMutationActionState } from "@/app/admin/invoices/actions";

type InvoiceMutationIntent = "duplicate" | "mark_sent" | "mark_paid" | "cancel";

type InvoiceMutationButtonProps = {
  invoiceId: string;
  intent: InvoiceMutationIntent;
  label: string;
  confirmMessage?: string;
  variant?: "inline" | "danger" | "primary";
  redirectOnDuplicate?: boolean;
};

const initialState: InvoiceMutationActionState = {
  success: false,
  message: "",
};

function SubmitButton({
  label,
  variant,
}: {
  label: string;
  variant: "inline" | "danger" | "primary";
}) {
  const { pending } = useFormStatus();

  const className =
    variant === "danger"
      ? "border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300 hover:bg-rose-100 hover:text-rose-800"
      : variant === "primary"
        ? "border-slate-950 bg-slate-950 text-white hover:bg-slate-800"
        : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950";

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex rounded-full border px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {pending ? "Working..." : label}
    </button>
  );
}

export function InvoiceMutationButton({
  invoiceId,
  intent,
  label,
  confirmMessage,
  variant = "inline",
  redirectOnDuplicate = false,
}: InvoiceMutationButtonProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(mutateInvoiceAction, initialState);

  useEffect(() => {
    if (!state.success) {
      return;
    }

    if (intent === "duplicate" && redirectOnDuplicate && state.invoiceId) {
      router.push(`/admin/invoices/${state.invoiceId}/edit`);
      router.refresh();
      return;
    }

    router.refresh();
  }, [intent, redirectOnDuplicate, router, state.invoiceId, state.success]);

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (confirmMessage && !window.confirm(confirmMessage)) {
          event.preventDefault();
        }
      }}
      className="space-y-2"
    >
      <input type="hidden" name="invoiceId" value={invoiceId} />
      <input type="hidden" name="intent" value={intent} />
      <SubmitButton label={label} variant={variant} />
      {state.message && !state.success ? <p className="text-sm text-rose-600">{state.message}</p> : null}
    </form>
  );
}
