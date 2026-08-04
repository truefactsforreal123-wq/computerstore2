import type { Metadata } from "next";
import { SupportView } from "@/components/support/support-view";

export const metadata: Metadata = { title: "الدعم والمساعدة" };

export default function SupportPage() {
  return <SupportView />;
}
