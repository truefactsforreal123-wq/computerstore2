"use client";

import { useDeferredValue, useState } from "react";
import { ChevronDown, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, products } from "@/data/products";
import type { CategoryId } from "@/types/store";
import { ProductCard } from "@/components/catalog/product-card";
import { cx } from "@/lib/utils";

type CategoryFilter = CategoryId | "all";
type SortOption = "featured" | "newest" | "price-low" | "price-high" | "rating";

interface CatalogViewProps {
  initialCategory: CategoryFilter;
  initialSort?: string;
}

export function CatalogView({ initialCategory, initialSort }: CatalogViewProps) {
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>(
    ["newest", "price-low", "price-high", "rating"].includes(initialSort ?? "")
      ? (initialSort as SortOption)
      : "featured",
  );
  const [brand, setBrand] = useState("all");
  const [memory, setMemory] = useState("all");
  const [inStock, setInStock] = useState(false);
  const [priceMax, setPriceMax] = useState(150000);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const deferredSearch = useDeferredValue(search);

  const brands = Array.from(new Set(products.map((product) => product.brand)));
  const filteredProducts = products
    .filter((product) => category === "all" || product.category === category)
    .filter((product) => brand === "all" || product.brand === brand)
    .filter((product) => product.price <= priceMax)
    .filter((product) => !inStock || product.stock !== "out")
    .filter((product) => memory === "all" || product.specs["الذاكرة"]?.includes(memory))
    .filter((product) => {
      const query = deferredSearch.trim().toLocaleLowerCase("ar");
      if (!query) return true;
      return [product.name, product.summary, product.brand, ...Object.values(product.specs)]
        .join(" ")
        .toLocaleLowerCase("ar")
        .includes(query);
    })
    .sort((a, b) => {
      if (sort === "newest") return Number(Boolean(b.newArrival)) - Number(Boolean(a.newArrival));
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });

  const clearFilters = () => {
    setCategory("all");
    setBrand("all");
    setMemory("all");
    setInStock(false);
    setPriceMax(150000);
    setSearch("");
  };

  const filterContent = (
    <>
      <div className="filter-group">
        <div className="filter-group-heading"><span>الفئة</span><SlidersHorizontal size={15} aria-hidden="true" /></div>
        <div className="filter-options">
          <button className={cx("filter-option", category === "all" && "is-selected")} type="button" onClick={() => setCategory("all")}>
            <span>كل المنتجات</span><small>{products.length}</small>
          </button>
          {categories.map((item) => (
            <button className={cx("filter-option", category === item.id && "is-selected")} type="button" onClick={() => setCategory(item.id)} key={item.id}>
              <span>{item.name}</span><small>{products.filter((product) => product.category === item.id).length}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="filter-group">
        <div className="filter-group-heading"><span>السعر حتى</span><strong>{new Intl.NumberFormat("ar-EG").format(priceMax)} جنيه</strong></div>
        <input className="range-input" type="range" min="5000" max="150000" step="1000" value={priceMax} onChange={(event) => setPriceMax(Number(event.target.value))} aria-label="أقصى سعر" />
        <div className="range-labels"><span>٥٬٠٠٠ جنيه</span><span>١٥٠٬٠٠٠ جنيه</span></div>
      </div>
      <div className="filter-group">
        <div className="filter-group-heading"><span>العلامة</span></div>
        <label className="check-option"><input type="radio" name="brand" checked={brand === "all"} onChange={() => setBrand("all")} /><span>كل العلامات</span></label>
        {brands.map((item) => <label className="check-option" key={item}><input type="radio" name="brand" checked={brand === item} onChange={() => setBrand(item)} /><span>{item}</span></label>)}
      </div>
      <div className="filter-group">
        <div className="filter-group-heading"><span>الذاكرة</span></div>
        <div className="filter-pills">
          {["all", "١٦", "٣٢", "٦٤"].map((value) => <button className={cx("filter-pill", memory === value && "is-selected")} key={value} type="button" onClick={() => setMemory(value)}>{value === "all" ? "الكل" : `${value} جيجابايت`}</button>)}
        </div>
      </div>
      <label className="toggle-option"><input type="checkbox" checked={inStock} onChange={(event) => setInStock(event.target.checked)} /><span className="toggle-track"><span /></span><span>المتوفر فقط</span></label>
    </>
  );

  return (
    <main id="main-content" className="catalog-page">
      <section className="catalog-hero" aria-labelledby="catalog-title">
        <div className="site-container catalog-hero-inner">
          <div>
            <span className="eyebrow">كل منتجات نواة</span>
            <h1 id="catalog-title">دوّر براحتك.<br /><em>وقارن قبل ما تختار.</em></h1>
          </div>
          <p>تجميعات ولابتوبات ومكونات اخترناها عشان تلاقي اللي يناسب شغلك ولعبك وميزانيتك.</p>
        </div>
      </section>

      <div className="site-container catalog-layout">
        <aside className={cx("catalog-sidebar", mobileFiltersOpen && "is-open")} aria-label="فلاتر المنتجات">
          <div className="mobile-filter-header"><strong>تصفية المنتجات</strong><button type="button" onClick={() => setMobileFiltersOpen(false)} aria-label="إغلاق الفلاتر"><X size={20} aria-hidden="true" /></button></div>
          {filterContent}
          <button className="clear-filters" type="button" onClick={clearFilters}>مسح كل الفلاتر</button>
        </aside>
        {mobileFiltersOpen && <button className="filter-backdrop" type="button" onClick={() => setMobileFiltersOpen(false)} aria-label="إغلاق الفلاتر" />}

        <section className="catalog-results" aria-label="قائمة المنتجات">
          <div className="catalog-toolbar">
            <button className="mobile-filter-trigger" type="button" onClick={() => setMobileFiltersOpen(true)}><Filter size={16} aria-hidden="true" /><span>الفلاتر</span></button>
            <div className="catalog-search">
              <Search size={17} aria-hidden="true" />
              <label className="sr-only" htmlFor="catalog-search">ابحث في المنتجات</label>
              <input id="catalog-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث بالاسم أو المواصفة..." />
              {search && <button type="button" onClick={() => setSearch("")} aria-label="مسح البحث"><X size={15} aria-hidden="true" /></button>}
            </div>
            <div className="catalog-toolbar-right">
              <span className="result-count">{filteredProducts.length} منتج</span>
              <label className="sort-control"><span>ترتيب:</span><select value={sort} onChange={(event) => setSort(event.target.value as SortOption)} aria-label="ترتيب المنتجات"><option value="featured">الأكثر صلة</option><option value="newest">الأحدث</option><option value="price-low">السعر: الأقل</option><option value="price-high">السعر: الأعلى</option><option value="rating">الأعلى تقييماً</option></select><ChevronDown size={15} aria-hidden="true" /></label>
            </div>
          </div>

          <div className="active-filters" aria-live="polite">
            {category !== "all" && <button type="button" onClick={() => setCategory("all")}>{categories.find((item) => item.id === category)?.name}<X size={13} aria-hidden="true" /></button>}
            {brand !== "all" && <button type="button" onClick={() => setBrand("all")}>{brand}<X size={13} aria-hidden="true" /></button>}
            {memory !== "all" && <button type="button" onClick={() => setMemory("all")}>{memory} جيجابايت<X size={13} aria-hidden="true" /></button>}
            {inStock && <button type="button" onClick={() => setInStock(false)}>متوفر فقط<X size={13} aria-hidden="true" /></button>}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid catalog-product-grid" id="products-grid">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="empty-results">
              <span className="empty-results-icon"><Search size={23} aria-hidden="true" /></span>
              <h2>مش لاقيين النتيجة دي.</h2>
              <p>جرّب كلمة أبسط أو شيل فلتر من اللي اخترتهم، وغالباً هتلاقي اللي بتدور عليه.</p>
              <button className="button button-dark" type="button" onClick={clearFilters}>مسح الفلاتر</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
