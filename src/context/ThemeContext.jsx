import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

const lightTheme = {
  bg: "#f8fafc",
  cardBg: "#ffffff",
  text: "#0f172a",
  border: "#e5e7eb",
};

const darkTheme = {
  bg: "#0b1220",
  cardBg: "#111827",
  text: "#e5e7eb",
  border: "#1f2933",
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem("rjtheme") || "light"
  );

  useEffect(() => {
    const rootElem = document.documentElement;
    const colors = theme === "dark" ? darkTheme : lightTheme;

    rootElem.style.setProperty("--primary-bg", colors.bg);
    rootElem.style.setProperty("--text", colors.text);
  }, [theme]);

  const toggleTheme = () => {
    let changetheme = theme === "light" ? "dark" : "light";

    setTheme(changetheme);
    localStorage.setItem("rjtheme", changetheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
};
