import type { Metadata } from "next";
import { ComparisonView } from "@/components/compare/comparison-view";

export const metadata: Metadata = {
  title: "مقارنة المنتجات",
  description: "قارن مواصفات أجهزة نواة جنباً إلى جنب.",
};

export default function ComparePage() {
  return <ComparisonView />;
}
