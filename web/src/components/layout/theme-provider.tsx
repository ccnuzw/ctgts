import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

/** 用户可选的界面主题；system 跟随操作系统设置。 */
export type ThemeValue = "light" | "dark" | "system";

type ThemeContextValue = {
  theme: ThemeValue;
  setTheme: (theme: ThemeValue) => void;
};

const STORAGE_KEY = "theme";
const ThemeContext = createContext<ThemeContextValue | null>(null);

/** 从本地设置读取主题；不可访问存储时回退到系统主题。 */
function readStoredTheme(): ThemeValue {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

/** 提供主题状态并同步根节点 class、color-scheme 与系统主题变化。 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeValue>(readStoredTheme);
  const setTheme = useCallback((nextTheme: ThemeValue) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // 存储不可用时仍允许当前页面切换主题。
    }
    setThemeState(nextTheme);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const resolved = theme === "system" ? (systemTheme.matches ? "dark" : "light") : theme;
      root.classList.toggle("dark", resolved === "dark");
      root.style.colorScheme = resolved;
    };

    applyTheme();
    if (theme !== "system") {
      return;
    }
    systemTheme.addEventListener("change", applyTheme);
    return () => systemTheme.removeEventListener("change", applyTheme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** 读取 ThemeProvider 提供的主题状态与 setter。 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
