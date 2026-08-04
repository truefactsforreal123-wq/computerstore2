"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, Moon, Scale, Search, ShoppingBag, Sun, UserRound, X } from "lucide-react";
import { useStore } from "@/context/store-context";
import { cx } from "@/lib/utils";

const navigation = [
  { href: "/products?category=desktops", label: "الأجهزة المكتبية" },
  { href: "/products?category=laptops", label: "المحمولة" },
  { href: "/products?category=components", label: "المكونات" },
  { href: "/products?category=monitors", label: "الشاشات" },
  { href: "/products?category=peripherals", label: "الملحقات" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme, cartCount, compareIds, wishlistIds } = useStore();

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <div className="announcement-bar">
        <div className="site-container announcement-inner">
          <span>شحن مجاني للطلبات فوق ٢٠٬٠٠٠ جنيه</span>
          <span className="announcement-divider" aria-hidden="true" />
          <span>توصيل لكل محافظات مصر واستلام من القاهرة</span>
          <Link href="/support">محتاج مساعدة؟</Link>
        </div>
      </div>

      <header className="site-header">
        <div className="site-container header-inner">
          <Link className="brand-mark" href="/" aria-label="نواة، الصفحة الرئيسية" onClick={closeMobile}>
            <span className="brand-symbol" aria-hidden="true">ن</span>
            <span className="brand-word">نواة<span>.</span></span>
          </Link>

          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link className="search-trigger" href="/products" aria-label="البحث في المنتجات">
              <Search size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>ابحث عن جهاز</span>
              <kbd>⌘ ك</kbd>
            </Link>
            <button
              className="theme-switch"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "تفعيل الوضع الأسود" : "تفعيل الوضع الأبيض"}
              title={theme === "light" ? "الوضع الأسود" : "الوضع الأبيض"}
            >
              {theme === "light" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
              <span>{theme === "light" ? "الوضع الليلي" : "الوضع النهاري"}</span>
            </button>
            <Link className="icon-button counted-icon" href="/compare" aria-label={`المقارنة، ${compareIds.length} منتجات`}>
              <Scale size={18} strokeWidth={1.8} aria-hidden="true" />
              {compareIds.length > 0 && <span className="count-bubble">{compareIds.length}</span>}
            </Link>
            <Link className="icon-button counted-icon desktop-only-action" href="/wishlist" aria-label={`المفضلة، ${wishlistIds.length} منتجات`}>
              <Heart size={18} strokeWidth={1.8} aria-hidden="true" />
              {wishlistIds.length > 0 && <span className="count-bubble">{wishlistIds.length}</span>}
            </Link>
            <Link className="icon-button counted-icon" href="/cart" aria-label={`السلة، ${cartCount} منتجات`}>
              <ShoppingBag size={18} strokeWidth={1.8} aria-hidden="true" />
              {cartCount > 0 && <span className="count-bubble">{cartCount}</span>}
            </Link>
            <Link className="icon-button desktop-only-action" href="/account" aria-label="الحساب">
              <UserRound size={18} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <button
              className="icon-button mobile-menu-button"
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className={cx("mobile-navigation", mobileOpen && "is-open")} id="mobile-navigation">
          <nav aria-label="التنقل للجوال">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMobile}>{item.label}</Link>
            ))}
            <Link href="/compare" onClick={closeMobile}>مقارنة المنتجات <span>{compareIds.length}</span></Link>
            <Link href="/wishlist" onClick={closeMobile}>المفضلة <span>{wishlistIds.length}</span></Link>
            <Link href="/account" onClick={closeMobile}>حسابي</Link>
          </nav>
          <button className="mobile-theme-row" type="button" onClick={toggleTheme}>
            <span>شكل الموقع</span>
            <strong>{theme === "light" ? "حوّله للوضع الليلي" : "حوّله للوضع النهاري"}</strong>
            {theme === "light" ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
          </button>
          <div className="mobile-search-note">
            <Search size={16} aria-hidden="true" />
            <span>استخدم البحث للوصول إلى جهازك بسرعة</span>
          </div>
        </div>
      </header>
    </>
  );
}
