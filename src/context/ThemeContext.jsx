import { createContext, useContext, useEffect, useState } from 'react';
import { profileApi } from '../api/profileApi';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(
    () => localStorage.getItem('cf_theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('cf_theme', theme);
  }, [theme]);

  const setTheme = async (nextTheme) => {
    setThemeState(nextTheme);
    try {
      await profileApi.patch({ theme: nextTheme });
    } catch {
      // Keep local preference if API is temporarily unavailable
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);