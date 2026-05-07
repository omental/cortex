import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

import { getInvoicePaymentMethodLabel, type InvoiceDetailRecord } from "@/lib/invoices";
import type { SiteSettingsRecord } from "@/lib/site-settings";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: "#ffffff",
    color: "#0f172a",
    fontFamily: "Helvetica",
    fontSize: 10.5,
    lineHeight: 1.5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 24,
  },
  section: {
    marginTop: 20,
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  brandLogo: {
    width: 96,
    height: 48,
    objectFit: "contain",
  },
  brandName: {
    fontSize: 22,
    fontWeight: 700,
  },
  brandMeta: {
    marginTop: 6,
    color: "#475569",
  },
  title: {
    fontSize: 30,
    fontWeight: 700,
    marginTop: 18,
  },
  badge: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "#eff6ff",
    color: "#1d4ed8",
    fontSize: 10,
    fontWeight: 700,
  },
  card: {
    flex: 1,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 16,
    backgroundColor: "#f8fafc",
  },
  cardLabel: {
    fontSize: 9,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "#64748b",
    marginBottom: 10,
  },
  cardText: {
    color: "#334155",
  },
  strong: {
    fontWeight: 700,
    color: "#0f172a",
  },
  table: {
    marginTop: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 14,
    overflow: "hidden",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f8fafc",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tableCellHeader: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 9,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#64748b",
    fontWeight: 700,
  },
  tableCell: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: "#334155",
  },
  summaryCard: {
    width: 210,
    marginLeft: "auto",
    marginTop: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 16,
    backgroundColor: "#f8fafc",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    color: "#475569",
  },
  summaryTotal: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#cbd5e1",
    flexDirection: "row",
    justifyContent: "space-between",
    fontWeight: 700,
    color: "#0f172a",
  },
  noteGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    marginTop: 18,
  },
  noteCard: {
    width: "48%",
    padding: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 14,
    backgroundColor: "#f8fafc",
  },
  paymentHistoryTitle: {
    marginTop: 18,
    fontSize: 11,
    fontWeight: 700,
    color: "#0f172a",
  },
  muted: {
    color: "#64748b",
  },
});

function formatCurrency(value: string, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value));
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(value);
}

function hasContent(value: string | null | undefined) {
  return Boolean(value?.trim());
}

export function InvoicePdfDocument({
  invoice,
  siteSettings,
}: {
  invoice: InvoiceDetailRecord;
  siteSettings: SiteSettingsRecord | null;
}) {
  const brandLogo = invoice.companyLogoUrl || siteSettings?.logo || null;
  const senderName = siteSettings?.siteName?.trim();
  const senderContact = invoice.createdBy.name?.trim() || invoice.createdBy.email;
  const detailCards = [
    {
      label: "Your Company Details",
      content: [senderName, senderContact].filter(Boolean),
    },
    {
      label: "Billed To",
      content: [
        invoice.billingName,
        invoice.billingCompany,
        invoice.billingEmail,
        invoice.billingPhone,
        invoice.billingAddress,
        invoice.billingTaxId ? `Tax ID: ${invoice.billingTaxId}` : null,
      ].filter(Boolean),
    },
    {
      label: "Invoice Details",
      content: [
        `Issue Date: ${formatDate(invoice.issueDate)}`,
        `Due Date: ${formatDate(invoice.dueDate)}`,
        `Currency: ${invoice.currency}`,
        `Reference: ${invoice.referenceNumber || "-"}`,
        `Created By: ${invoice.createdBy.name || invoice.createdBy.email}`,
      ],
    },
  ];
  const supplementalCards = [
    hasContent(invoice.paymentInstructions)
      ? { label: "Payment Instructions", content: invoice.paymentInstructions!.trim() }
      : null,
    hasContent(invoice.notes) ? { label: "Notes", content: invoice.notes!.trim() } : null,
    hasContent(invoice.terms) ? { label: "Terms", content: invoice.terms!.trim() } : null,
    hasContent(invoice.footerNote) ? { label: "Footer Note", content: invoice.footerNote!.trim() } : null,
  ].filter(Boolean) as { label: string; content: string }[];

  return (
    <Document title={invoice.invoiceNumber}>
      <Page size="A4" style={styles.page}>
        <View style={styles.brandRow}>
          <View>
            {brandLogo ? <Image src={brandLogo} style={styles.brandLogo} /> : null}
          </View>

          <View>
            <Text style={styles.title}>{invoice.invoiceNumber}</Text>
            <Text style={styles.badge}>{invoice.status.replaceAll("_", " ")}</Text>
          </View>
        </View>

        <View style={[styles.row, styles.section, { flexWrap: "wrap" }]}>
          {detailCards.map((card) => (
            <View key={card.label} style={[styles.card, { minWidth: "30%" }]}>
              <Text style={styles.cardLabel}>{card.label}</Text>
              {card.content.map((line, index) => (
                <Text key={`${card.label}-${index}`} style={index === 0 ? styles.strong : styles.cardText}>
                  {line}
                </Text>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableCellHeader, { flex: 2 }]}>Item</Text>
            <Text style={[styles.tableCellHeader, { flex: 1.4 }]}>Description</Text>
            <Text style={[styles.tableCellHeader, { flex: 0.7 }]}>Qty</Text>
            <Text style={[styles.tableCellHeader, { flex: 1 }]}>Unit</Text>
            <Text style={[styles.tableCellHeader, { flex: 0.8 }]}>Tax</Text>
            <Text style={[styles.tableCellHeader, { flex: 1 }]}>Total</Text>
          </View>

          {invoice.lineItems.map((item, index) => (
            <View
              key={item.id}
              style={index === invoice.lineItems.length - 1 ? [styles.tableRow, { borderBottomWidth: 0 }] : styles.tableRow}
            >
              <Text style={[styles.tableCell, { flex: 2 }]}>{item.itemName}</Text>
              <Text style={[styles.tableCell, { flex: 1.4 }]}>{item.description || "-"}</Text>
              <Text style={[styles.tableCell, { flex: 0.7 }]}>{item.quantity}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{formatCurrency(item.unitPrice, invoice.currency)}</Text>
              <Text style={[styles.tableCell, { flex: 0.8 }]}>{item.taxRate}%</Text>
              <Text style={[styles.tableCell, { flex: 1, fontWeight: 700 }]}>{formatCurrency(item.lineTotal, invoice.currency)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text>Subtotal</Text>
            <Text>{formatCurrency(invoice.subtotal, invoice.currency)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Tax Total</Text>
            <Text>{formatCurrency(invoice.taxTotal, invoice.currency)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Discount</Text>
            <Text>
              {invoice.discountType === "PERCENTAGE"
                ? `${invoice.discountValue}%`
                : formatCurrency(invoice.discountValue, invoice.currency)}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Shipping</Text>
            <Text>{formatCurrency(invoice.shippingAmount, invoice.currency)}</Text>
          </View>
          <View style={styles.summaryTotal}>
            <Text>Total</Text>
            <Text>{formatCurrency(invoice.total, invoice.currency)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Amount Paid</Text>
            <Text>{formatCurrency(invoice.amountPaid, invoice.currency)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Balance Due</Text>
            <Text>{formatCurrency(invoice.balanceDue, invoice.currency)}</Text>
          </View>
        </View>

        <Text style={styles.paymentHistoryTitle}>Payment History</Text>
        {invoice.payments.length === 0 ? (
          <Text style={[styles.muted, { marginTop: 6 }]}>No payments recorded yet.</Text>
        ) : (
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableCellHeader, { flex: 1 }]}>Date</Text>
              <Text style={[styles.tableCellHeader, { flex: 1 }]}>Amount</Text>
              <Text style={[styles.tableCellHeader, { flex: 1.2 }]}>Method</Text>
              <Text style={[styles.tableCellHeader, { flex: 1.4 }]}>Reference</Text>
            </View>
            {invoice.payments.map((payment, index) => (
              <View
                key={payment.id}
                style={index === invoice.payments.length - 1 ? [styles.tableRow, { borderBottomWidth: 0 }] : styles.tableRow}
              >
                <Text style={[styles.tableCell, { flex: 1 }]}>{formatDate(payment.paymentDate)}</Text>
                <Text style={[styles.tableCell, { flex: 1 }]}>{formatCurrency(payment.amount, invoice.currency)}</Text>
                <Text style={[styles.tableCell, { flex: 1.2 }]}>{getInvoicePaymentMethodLabel(payment.paymentMethod)}</Text>
                <Text style={[styles.tableCell, { flex: 1.4 }]}>{payment.transactionReference || "-"}</Text>
              </View>
            ))}
          </View>
        )}

        {supplementalCards.length > 0 ? (
          <View style={styles.noteGrid}>
            {supplementalCards.map((card) => (
              <View key={card.label} style={styles.noteCard}>
                <Text style={styles.cardLabel}>{card.label}</Text>
                <Text style={styles.cardText}>{card.content}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
