import { notFound } from "next/navigation";

import { getInvoiceById } from "@/app/admin/invoices/actions";
import { InvoiceForm } from "@/components/admin/invoices/invoice-form";
import { invoiceRecordToFormValues } from "@/lib/invoices";

type AdminEditInvoicePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function AdminEditInvoicePage({ params }: AdminEditInvoicePageProps) {
  const { id } = await params;
  const invoice = await getInvoiceById(id);

  if (!invoice) {
    notFound();
  }

  return (
    <InvoiceForm
      mode="edit"
      title={invoice.invoiceNumber}
      description="Update client information, line items, totals, and invoice terms while keeping server-side calculations authoritative."
      values={invoiceRecordToFormValues(invoice)}
    />
  );
}
