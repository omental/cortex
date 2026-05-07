import { notFound } from "next/navigation";

import { getInvoiceById } from "@/app/admin/invoices/actions";
import { AutoPrintInvoice } from "@/components/admin/invoices/auto-print-invoice";
import { InvoiceDetail } from "@/components/admin/invoices/invoice-detail";
import { getSiteSettings } from "@/lib/site-settings";

type AdminInvoiceDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams?: Promise<{
    print?: string;
  }>;
};

export default async function AdminInvoiceDetailPage({ params, searchParams }: AdminInvoiceDetailPageProps) {
  const { id } = await params;
  const [invoice, siteSettings, resolvedSearchParams] = await Promise.all([
    getInvoiceById(id),
    getSiteSettings(),
    searchParams,
  ]);

  if (!invoice) {
    notFound();
  }

  return (
    <>
      <AutoPrintInvoice enabled={resolvedSearchParams?.print === "1"} />
      <InvoiceDetail invoice={invoice} siteSettings={siteSettings} />
    </>
  );
}
