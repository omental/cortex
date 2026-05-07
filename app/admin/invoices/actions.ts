"use server";

import { revalidatePath } from "next/cache";

import { getCurrentUser } from "@/lib/auth";
import {
  cancelInvoice,
  createInvoice as createInvoiceRecord,
  deleteInvoiceById as deleteInvoiceRecord,
  duplicateInvoice as duplicateInvoiceRecord,
  generateNextInvoiceNumber,
  getInvoiceById,
  getInvoices,
  markInvoicePaid,
  markInvoiceSent,
  recordInvoicePayment,
  updateInvoice as updateInvoiceRecord,
  validateInvoiceInput,
  validateInvoicePaymentInput,
} from "@/lib/invoices";
import type { InvoiceActionErrors } from "@/types/invoice";

export { generateNextInvoiceNumber, getInvoiceById, getInvoices };

export type InvoiceActionState = {
  success: boolean;
  message: string;
  errors?: InvoiceActionErrors;
  invoiceId?: string;
};

export type DeleteInvoiceActionState = {
  success: boolean;
  message: string;
};

export type InvoiceMutationActionState = {
  success: boolean;
  message: string;
  invoiceId?: string;
};

export type RecordPaymentActionState = {
  success: boolean;
  message: string;
  errors?: InvoiceActionErrors;
};

const initialState: InvoiceActionState = {
  success: false,
  message: "",
};

const initialDeleteState: DeleteInvoiceActionState = {
  success: false,
  message: "",
};

const initialMutationState: InvoiceMutationActionState = {
  success: false,
  message: "",
};

const initialPaymentState: RecordPaymentActionState = {
  success: false,
  message: "",
};

function revalidateInvoicePaths(invoiceId?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/invoices");
  revalidatePath("/admin/invoices/new");

  if (invoiceId) {
    revalidatePath(`/admin/invoices/${invoiceId}`);
    revalidatePath(`/admin/invoices/${invoiceId}/edit`);
    revalidatePath(`/admin/invoices/${invoiceId}/pdf`);
  }
}

export async function saveInvoiceAction(
  _previousState: InvoiceActionState = initialState,
  formData: FormData,
): Promise<InvoiceActionState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
      errors: {
        form: "Authentication is required to save invoices.",
      },
    };
  }

  const validation = validateInvoiceInput({
    id: formData.get("id")?.toString(),
    clientId: formData.get("clientId")?.toString(),
    invoiceNumber: formData.get("invoiceNumber")?.toString(),
    status: formData.get("status")?.toString(),
    issueDate: formData.get("issueDate")?.toString(),
    dueDate: formData.get("dueDate")?.toString(),
    currency: formData.get("currency")?.toString(),
    referenceNumber: formData.get("referenceNumber")?.toString(),
    billingName: formData.get("billingName")?.toString(),
    billingCompany: formData.get("billingCompany")?.toString(),
    billingEmail: formData.get("billingEmail")?.toString(),
    billingPhone: formData.get("billingPhone")?.toString(),
    billingAddress: formData.get("billingAddress")?.toString(),
    billingTaxId: formData.get("billingTaxId")?.toString(),
    companyLogoUrl: formData.get("companyLogoUrl")?.toString(),
    notes: formData.get("notes")?.toString(),
    terms: formData.get("terms")?.toString(),
    footerNote: formData.get("footerNote")?.toString(),
    paymentInstructions: formData.get("paymentInstructions")?.toString(),
    discountType: formData.get("discountType")?.toString(),
    discountValue: formData.get("discountValue")?.toString(),
    shippingAmount: formData.get("shippingAmount")?.toString(),
    lineItemsJson: formData.get("lineItemsJson")?.toString(),
  });

  if (!validation.success) {
    return {
      success: false,
      message: "Please review the invoice details and try again.",
      errors: validation.errors,
    };
  }

  try {
    const invoice = validation.data.id
      ? await updateInvoiceRecord({ ...validation.data, id: validation.data.id })
      : await createInvoiceRecord({ ...validation.data, createdById: currentUser.id });

    revalidateInvoicePaths(invoice.id);

    return {
      success: true,
      message: validation.data.id ? "Invoice updated successfully." : "Invoice created successfully.",
      invoiceId: invoice.id,
    };
  } catch (error) {
    return {
      success: false,
      message: "Unable to save the invoice right now.",
      errors: {
        form: error instanceof Error ? error.message : "Unknown error while saving the invoice.",
      },
    };
  }
}

export async function deleteInvoiceAction(
  _previousState: DeleteInvoiceActionState = initialDeleteState,
  formData: FormData,
): Promise<DeleteInvoiceActionState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
    };
  }

  const id = formData.get("id")?.toString().trim();

  if (!id) {
    return {
      success: false,
      message: "Missing invoice id for deletion.",
    };
  }

  try {
    const result = await deleteInvoiceRecord(id);

    revalidateInvoicePaths(id);

    if (!result.success) {
      return {
        success: false,
        message: "This invoice no longer exists.",
      };
    }

    return {
      success: true,
      message: "Invoice deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unable to delete the invoice right now.",
    };
  }
}

export async function mutateInvoiceAction(
  _previousState: InvoiceMutationActionState = initialMutationState,
  formData: FormData,
): Promise<InvoiceMutationActionState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
    };
  }

  const invoiceId = formData.get("invoiceId")?.toString().trim();
  const intent = formData.get("intent")?.toString().trim();

  if (!invoiceId || !intent) {
    return {
      success: false,
      message: "Missing invoice action details.",
    };
  }

  try {
    if (intent === "duplicate") {
      const invoice = await duplicateInvoiceRecord({
        invoiceId,
        createdById: currentUser.id,
      });

      revalidateInvoicePaths(invoiceId);
      revalidateInvoicePaths(invoice.id);

      return {
        success: true,
        message: "Invoice duplicated successfully.",
        invoiceId: invoice.id,
      };
    }

    if (intent === "mark_sent") {
      await markInvoiceSent(invoiceId);
      revalidateInvoicePaths(invoiceId);
      return {
        success: true,
        message: "Invoice marked as sent.",
      };
    }

    if (intent === "mark_paid") {
      await markInvoicePaid({
        invoiceId,
        recordedById: currentUser.id,
      });
      revalidateInvoicePaths(invoiceId);
      return {
        success: true,
        message: "Invoice marked as paid and payment recorded.",
      };
    }

    if (intent === "cancel") {
      await cancelInvoice(invoiceId);
      revalidateInvoicePaths(invoiceId);
      return {
        success: true,
        message: "Invoice cancelled successfully.",
      };
    }

    return {
      success: false,
      message: "Unsupported invoice action.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unable to update the invoice right now.",
    };
  }
}

export async function recordInvoicePaymentAction(
  _previousState: RecordPaymentActionState = initialPaymentState,
  formData: FormData,
): Promise<RecordPaymentActionState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return {
      success: false,
      message: "Your session has expired. Please log in again.",
      errors: {
        form: "Authentication is required to record a payment.",
      },
    };
  }

  const invoiceId = formData.get("invoiceId")?.toString().trim();

  if (!invoiceId) {
    return {
      success: false,
      message: "Missing invoice id.",
      errors: {
        form: "Select an invoice before recording a payment.",
      },
    };
  }

  const validation = validateInvoicePaymentInput({
    paymentDate: formData.get("paymentDate")?.toString(),
    amount: formData.get("amount")?.toString(),
    paymentMethod: formData.get("paymentMethod")?.toString(),
    transactionReference: formData.get("transactionReference")?.toString(),
    notes: formData.get("notes")?.toString(),
  });

  if (!validation.success) {
    return {
      success: false,
      message: "Please review the payment details and try again.",
      errors: validation.errors,
    };
  }

  try {
    await recordInvoicePayment({
      invoiceId,
      recordedById: currentUser.id,
      ...validation.data,
    });

    revalidateInvoicePaths(invoiceId);

    return {
      success: true,
      message: "Payment recorded successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: "Unable to record the payment right now.",
      errors: {
        form: error instanceof Error ? error.message : "Unknown error while recording the payment.",
      },
    };
  }
}
