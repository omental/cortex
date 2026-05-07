type InvoiceSummaryCardProps = {
  currency: string;
  subtotal: string;
  taxTotal: string;
  discountLabel: string;
  shippingAmount: string;
  total: string;
  amountPaid: string;
  balanceDue: string;
};

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-slate-500">{label}</span>
      <span className={strong ? "text-base font-semibold text-slate-950" : "text-sm font-medium text-slate-700"}>{value}</span>
    </div>
  );
}

export function InvoiceSummaryCard({
  currency,
  subtotal,
  taxTotal,
  discountLabel,
  shippingAmount,
  total,
  amountPaid,
  balanceDue,
}: InvoiceSummaryCardProps) {
  return (
    <section className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Invoice Summary</p>
      <div className="mt-4 space-y-3">
        <Row label="Currency" value={currency} />
        <Row label="Subtotal" value={subtotal} />
        <Row label="Tax Total" value={taxTotal} />
        <Row label="Discount" value={discountLabel} />
        <Row label="Shipping / Extra Fees" value={shippingAmount} />
        <div className="border-t border-slate-200 pt-3">
          <Row label="Grand Total" value={total} strong />
        </div>
        <Row label="Amount Paid" value={amountPaid} />
        <Row label="Balance Due" value={balanceDue} strong />
      </div>
    </section>
  );
}
