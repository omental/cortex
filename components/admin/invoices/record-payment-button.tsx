"use client";

import { useActionState, useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";
import type { InvoicePaymentMethod } from "@prisma/client";

import { recordInvoicePaymentAction, type RecordPaymentActionState } from "@/app/admin/invoices/actions";

const PAYMENT_METHOD_OPTIONS: { value: InvoicePaymentMethod; label: string }[] = [
  { value: "BANK_TRANSFER", label: "Bank Transfer" },
  { value: "CASH", label: "Cash" },
  { value: "CARD", label: "Card" },
  { value: "MOBILE_PAYMENT", label: "Mobile Payment" },
  { value: "OTHER", label: "Other" },
];

type RecordPaymentButtonProps = {
  invoiceId: string;
  currency: string;
  remainingBalance: string;
  disabled?: boolean;
  disabledReason?: string;
};

const initialState: RecordPaymentActionState = {
  success: false,
  message: "",
};

function SubmitPaymentButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Recording..." : "Record Payment"}
    </button>
  );
}

export function RecordPaymentButton({
  invoiceId,
  currency,
  remainingBalance,
  disabled = false,
  disabledReason,
}: RecordPaymentButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState(remainingBalance);
  const [state, formAction] = useActionState(recordInvoicePaymentAction, initialState);
  const headingId = useId();

  useEffect(() => {
    if (!isOpen) {
      setAmount(remainingBalance);
    }
  }, [isOpen, remainingBalance]);

  useEffect(() => {
    if (!state.success) {
      return;
    }

    setIsOpen(false);
    setAmount(remainingBalance);
    router.refresh();
  }, [remainingBalance, router, state.success]);

  if (disabled) {
    return (
      <div className="space-y-2">
        <button
          type="button"
          disabled
          className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-400"
        >
          Add Payment
        </button>
        {disabledReason ? <p className="text-sm text-slate-500">{disabledReason}</p> : null}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
      >
        Add Payment
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 py-8">
          <div className="w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Invoice Payment</p>
                <h3 id={headingId} className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
                  Record a payment
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">
                  Remaining balance:{" "}
                  <span className="font-medium text-slate-950">
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency,
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(Number(remainingBalance))}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 text-slate-500 transition hover:text-slate-950"
                aria-label="Close payment dialog"
              >
                ×
              </button>
            </div>

            <form action={formAction} className="mt-6 space-y-5" aria-labelledby={headingId}>
              <input type="hidden" name="invoiceId" value={invoiceId} />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${headingId}-date`} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    Payment Date
                  </label>
                  <input
                    id={`${headingId}-date`}
                    type="date"
                    name="paymentDate"
                    defaultValue={new Date().toISOString().slice(0, 10)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                  />
                  {state.errors?.paymentDate ? <p className="mt-2 text-sm text-rose-600">{state.errors.paymentDate}</p> : null}
                </div>

                <div>
                  <label htmlFor={`${headingId}-amount`} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    Amount
                  </label>
                  <input
                    id={`${headingId}-amount`}
                    type="text"
                    name="amount"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                  />
                  {state.errors?.paymentAmount ? <p className="mt-2 text-sm text-rose-600">{state.errors.paymentAmount}</p> : null}
                </div>

                <div>
                  <label htmlFor={`${headingId}-method`} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    Payment Method
                  </label>
                  <select
                    id={`${headingId}-method`}
                    name="paymentMethod"
                    defaultValue="BANK_TRANSFER"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                  >
                    {PAYMENT_METHOD_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor={`${headingId}-reference`} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    Transaction Reference
                  </label>
                  <input
                    id={`${headingId}-reference`}
                    type="text"
                    name="transactionReference"
                    placeholder="Optional payment reference"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor={`${headingId}-notes`} className="mb-2 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                  Notes
                </label>
                <textarea
                  id={`${headingId}-notes`}
                  name="notes"
                  rows={4}
                  placeholder="Optional payment note"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none"
                />
              </div>

              {state.errors?.form ? <p className="text-sm text-rose-600">{state.errors.form}</p> : null}
              {state.message && state.success ? <p className="text-sm text-emerald-700">{state.message}</p> : null}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                >
                  Close
                </button>
                <SubmitPaymentButton />
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
