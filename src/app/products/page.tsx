import type { CategoryId } from "@/types/store";
import { CatalogView } from "@/components/catalog/catalog-view";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; sort?: string }>;
}

export const metadata = {
  title: "كل المنتجات",
  description: "تصفح أجهزة نواة ومكوناتها وملحقاتها.",
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const validCategories: CategoryId[] = ["desktops", "laptops", "components", "monitors", "peripherals", "networking"];
  const initialCategory = validCategories.includes(params.category as CategoryId)
    ? (params.category as CategoryId)
    : "all";

  return <CatalogView initialCategory={initialCategory} initialSort={params.sort} />;
}
