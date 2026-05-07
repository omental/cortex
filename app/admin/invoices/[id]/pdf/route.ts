import { renderToBuffer } from "@react-pdf/renderer";
import { NextResponse } from "next/server";
import { createElement } from "react";

import { InvoicePdfDocument } from "@/components/admin/invoices/invoice-pdf-document";
import { getCurrentUser } from "@/lib/auth";
import { getInvoiceById } from "@/lib/invoices";
import { getSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

type InvoicePdfRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: InvoicePdfRouteProps) {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return NextResponse.json({ message: "Authentication required." }, { status: 401 });
  }

  const { id } = await params;
  const [invoice, siteSettings] = await Promise.all([getInvoiceById(id), getSiteSettings()]);

  if (!invoice) {
    return NextResponse.json({ message: "Invoice not found." }, { status: 404 });
  }

  const document = createElement(InvoicePdfDocument, {
    invoice,
    siteSettings,
  });
  const buffer = await renderToBuffer(document as never);
  const fileName = `${invoice.invoiceNumber.toLowerCase()}.pdf`;

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=\"${fileName}\"`,
      "Cache-Control": "no-store",
    },
  });
}
