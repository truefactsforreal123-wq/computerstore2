import type { Metadata } from "next";
import "@fontsource-variable/alexandria";
import "@/app/globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CompareTray } from "@/components/layout/compare-tray";
import { StoreNotice } from "@/components/layout/store-notice";
import { StoreProvider } from "@/context/store-context";

export const metadata: Metadata = {
  title: {
    default: "نواة — الكمبيوتر الصح ليك",
    template: "%s | نواة",
  },
  description: "متجر كمبيوتر مصري للتجميعات واللابتوبات والمكونات والشاشات والملحقات.",
};

const themeScript = `
  (function () {
    try {
      var raw = localStorage.getItem('nawa-theme');
      var stored = raw;
      try { stored = JSON.parse(raw); } catch (error) {}
      var theme = stored === 'dark' || stored === 'light'
        ? stored
        : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.dataset.theme = theme;
    } catch (error) {}
  }());
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar-EG" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <a className="skip-link" href="#main-content">انتقل إلى المحتوى الرئيسي</a>
        <StoreProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <CompareTray />
          <StoreNotice />
        </StoreProvider>
      </body>
    </html>
  );
}
