"use client";

import { useEffect } from "react";

export function AutoPrintInvoice({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const timer = window.setTimeout(() => {
      window.print();
    }, 200);

    return () => window.clearTimeout(timer);
  }, [enabled]);

  return null;
}
