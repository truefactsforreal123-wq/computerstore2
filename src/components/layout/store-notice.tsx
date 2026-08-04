"use client";

import { Check } from "lucide-react";
import { useStore } from "@/context/store-context";

export function StoreNotice() {
  const { notice } = useStore();

  if (!notice) return null;

  return (
    <div className="store-notice" role="status" aria-live="polite">
      <span><Check size={14} aria-hidden="true" /></span>
      <strong>{notice}</strong>
    </div>
  );
}
