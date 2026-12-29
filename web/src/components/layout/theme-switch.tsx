import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";

import { useTheme, type ThemeValue } from "@/components/layout/theme-provider";

import { ChromeSegment } from "@/components/chrome/chrome";

/**
 * 主题切换：浅色 / 深色 / 跟随系统。
 *
 * 用应用级 ThemeProvider 管理，并将用户选择写入 localStorage。
 */
export function ThemeSwitch({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <ChromeSegment<ThemeValue>
      id="theme"
      label="主题"
      className={className}
      value={theme}
      onChange={setTheme}
      options={[
        { value: "light", label: <SunIcon className="size-3.5" /> },
        { value: "dark", label: <MoonIcon className="size-3.5" /> },
        { value: "system", label: <MonitorIcon className="size-3.5" /> },
      ]}
    />
  );
}
