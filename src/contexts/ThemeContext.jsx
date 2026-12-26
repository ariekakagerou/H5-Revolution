import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

/**
 * ThemeProvider
 * Primary theme: "light" (Editorial Ivory / Obsidian / Stage Gold)
 * Secondary theme: "dark" (Obsidian Stage / Gold & Crimson)
 */
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("h5_theme_v2");
    if (saved === "dark") return "dark";
    return "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
      root.setAttribute("data-theme", "dark");
      document.body.style.backgroundColor = "#0B0B10";
      document.body.style.color = "#F4F4F5";
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      document.body.style.backgroundColor = "#FAF8F3";
      document.body.style.color = "#111115";
    }
    localStorage.setItem("h5_theme_v2", theme);
    localStorage.setItem("h5_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === "dark" }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
