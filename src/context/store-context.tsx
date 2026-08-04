"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProductById } from "@/data/products";
import type { CartLine } from "@/types/store";

type Theme = "light" | "dark";

interface StoreContextValue {
  theme: Theme;
  toggleTheme: () => void;
  cart: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  compareIds: string[];
  wishlistIds: string[];
  notice: string | null;
  hydrated: boolean;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isWishlisted: (productId: string) => boolean;
  isCompared: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const emptyCart: CartLine[] = [];
const emptyIds: string[] = [];

function subscribeToStorage(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("nawa-storage", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("nawa-storage", listener);
  };
}

function subscribeToBrowser() {
  return () => undefined;
}

function readStored<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    if (!value) return fallback;
    if (key === "nawa-theme" && (value === "light" || value === "dark")) {
      return value as T;
    }
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function useStoredValue<T>(key: string, fallback: T) {
  const fallbackJson = JSON.stringify(fallback);
  const rawValue = useSyncExternalStore(
    subscribeToStorage,
    () =>
      window.localStorage.getItem(key) ??
      (key === "nawa-theme"
        ? JSON.stringify(document.documentElement.dataset.theme ?? fallback)
        : fallbackJson),
    () => fallbackJson,
  );

  let value = fallback;
  try {
    value = JSON.parse(rawValue) as T;
  } catch {
    value = key === "nawa-theme" && (rawValue === "light" || rawValue === "dark")
      ? (rawValue as T)
      : fallback;
  }

  const setValue = (next: T | ((current: T) => T)) => {
    const current = readStored<T>(key, fallback);
    const resolved = typeof next === "function"
      ? (next as (current: T) => T)(current)
      : next;
    window.localStorage.setItem(key, JSON.stringify(resolved));
    window.dispatchEvent(new Event("nawa-storage"));
  };

  return [value, setValue] as const;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useStoredValue<Theme>("nawa-theme", "light");
  const [cart, setCart] = useStoredValue<CartLine[]>("nawa-cart", emptyCart);
  const [compareIds, setCompareIds] = useStoredValue<string[]>("nawa-compare", emptyIds);
  const [wishlistIds, setWishlistIds] = useStoredValue<string[]>("nawa-wishlist", emptyIds);
  const [notice, setNotice] = useState<string | null>(null);
  const hydrated = useSyncExternalStore(subscribeToBrowser, () => true, () => false);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    return () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    };
  }, []);

  const showNotice = (message: string) => {
    setNotice(message);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 3200);
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const addToCart = (productId: string, quantity = 1) => {
    const product = getProductById(productId);
    if (!product || product.stock === "out") {
      showNotice("المنتج ده مش متوفر دلوقتي");
      return;
    }

    setCart((current) => {
      const existing = current.find((line) => line.productId === productId);
      if (existing) {
        return current.map((line) =>
          line.productId === productId
            ? { ...line, quantity: Math.min(line.quantity + quantity, 10) }
            : line,
        );
      }
      return [...current, { productId, quantity: Math.min(quantity, 10) }];
    });
    showNotice(`اتضاف «${product.shortName}» للسلة`);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((current) =>
      current.map((line) =>
        line.productId === productId ? { ...line, quantity: Math.min(quantity, 10) } : line,
      ),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((current) => current.filter((line) => line.productId !== productId));
    showNotice("شيلنا المنتج من السلة");
  };

  const toggleWishlist = (productId: string) => {
    const product = getProductById(productId);
    if (!product) return;
    const currentlySaved = wishlistIds.includes(productId);
    setWishlistIds((current) =>
      currentlySaved ? current.filter((id) => id !== productId) : [...current, productId],
    );
    showNotice(currentlySaved ? "شيلناه من المفضلة" : "حفظناه في المفضلة");
  };

  const toggleCompare = (productId: string) => {
    const product = getProductById(productId);
    if (!product) return;
    const alreadyCompared = compareIds.includes(productId);

    if (alreadyCompared) {
      setCompareIds((current) => current.filter((id) => id !== productId));
      showNotice("شيلناه من المقارنة");
      return;
    }

    if (compareIds.length >= 4) {
      showNotice("تقدر تقارن أربع منتجات بالكتير");
      return;
    }

    setCompareIds((current) => [...current, productId]);
    showNotice("اتضاف للمقارنة");
  };

  const removeFromCompare = (productId: string) => {
    setCompareIds((current) => current.filter((id) => id !== productId));
  };

  const clearCompare = () => {
    setCompareIds([]);
    showNotice("فضّينا قائمة المقارنة");
  };

  const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
  const cartSubtotal = cart.reduce((total, line) => {
    const product = getProductById(line.productId);
    return total + (product?.price ?? 0) * line.quantity;
  }, 0);

  const value: StoreContextValue = {
    theme,
    toggleTheme,
    cart,
    cartCount,
    cartSubtotal,
    compareIds,
    wishlistIds,
    notice,
    hydrated,
    addToCart,
    updateQuantity,
    removeFromCart,
    toggleWishlist,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    isWishlisted: (productId: string) => wishlistIds.includes(productId),
    isCompared: (productId: string) => compareIds.includes(productId),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
