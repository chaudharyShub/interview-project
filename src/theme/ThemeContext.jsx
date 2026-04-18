import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);

const STORAGE_KEY = "dashboard-theme";

const DARK_TOKENS = {
  gridLine: "rgba(255,255,255,0.06)",
  axisText: "#6b7499",
  tooltipBg: "#1b2559",
  tooltipBorder: "rgba(255,255,255,0.08)",
  tooltipText: "#ffffff",
  cursorStroke: "rgba(255,255,255,0.15)",
  cursorFill: "rgba(255,255,255,0.04)",
};

const LIGHT_TOKENS = {
  gridLine: "rgba(15,21,53,0.07)",
  axisText: "#707eae",
  tooltipBg: "#ffffff",
  tooltipBorder: "rgba(15,21,53,0.1)",
  tooltipText: "#1b2559",
  cursorStroke: "rgba(15,21,53,0.18)",
  cursorFill: "rgba(15,21,53,0.04)",
};

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return "dark";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      chartTokens: theme === "dark" ? DARK_TOKENS : LIGHT_TOKENS,
    }),
    [theme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
