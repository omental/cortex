import { generateNextInvoiceNumber } from "@/app/admin/invoices/actions";
import { InvoiceForm } from "@/components/admin/invoices/invoice-form";
import { getDefaultInvoiceFormValues } from "@/lib/invoices";

export default async function AdminNewInvoicePage() {
  const invoiceNumber = await generateNextInvoiceNumber();

  return (
    <InvoiceForm
      mode="new"
      title="Create Invoice"
      description="Build a structured invoice with billable rows, summary totals, and reusable payment details."
      values={getDefaultInvoiceFormValues(invoiceNumber)}
    />
  );
}
