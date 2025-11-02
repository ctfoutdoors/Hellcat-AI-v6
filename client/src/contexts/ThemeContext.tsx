import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "blue" | "dark" | "night" | "light";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({
  children,
  defaultTheme = "blue",
}: {
  children: ReactNode;
  defaultTheme?: Theme;
}) {
  const [theme, setThemeState] = useState<Theme>(() => {
    // Check localStorage first
    const stored = localStorage.getItem("hellcat-theme");
    if (stored && ["blue", "dark", "night", "light"].includes(stored)) {
      return stored as Theme;
    }
    return defaultTheme;
  });

  useEffect(() => {
    // Apply theme to document
    console.log("[ThemeContext] Applying theme:", theme);
    document.documentElement.setAttribute("data-theme", theme);
    // Persist to localStorage
    localStorage.setItem("hellcat-theme", theme);
    console.log("[ThemeContext] Theme applied to document:", document.documentElement.getAttribute("data-theme"));
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
