"use client";

import { useActionState, useEffect } from "react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { deleteInvoiceAction, type DeleteInvoiceActionState } from "@/app/admin/invoices/actions";

type DeleteInvoiceButtonProps = {
  invoiceId: string;
  invoiceNumber: string;
  redirectTo?: string;
  variant?: "inline" | "danger";
};

const initialState: DeleteInvoiceActionState = {
  success: false,
  message: "",
};

function DeleteSubmitButton({ variant }: { variant: "inline" | "danger" }) {
  const { pending } = useFormStatus();

  const className =
    variant === "danger"
      ? "border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300 hover:bg-rose-100 hover:text-rose-800"
      : "border-rose-200 bg-white text-rose-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800";

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex rounded-full border px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}

export function DeleteInvoiceButton({
  invoiceId,
  invoiceNumber,
  redirectTo,
  variant = "inline",
}: DeleteInvoiceButtonProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(deleteInvoiceAction, initialState);

  useEffect(() => {
    if (!state.success) {
      return;
    }

    if (redirectTo) {
      router.push(redirectTo as Route);
      router.refresh();
      return;
    }

    router.refresh();
  }, [redirectTo, router, state.success]);

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(`Delete invoice "${invoiceNumber}" permanently? This cannot be undone.`);

        if (!confirmed) {
          event.preventDefault();
        }
      }}
      className="space-y-2"
    >
      <input type="hidden" name="id" value={invoiceId} />
      <DeleteSubmitButton variant={variant} />
      {state.message && !state.success ? <p className="text-sm text-rose-600">{state.message}</p> : null}
    </form>
  );
}
