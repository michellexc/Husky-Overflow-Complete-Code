import { createContext } from 'react';

/**
 * Interface representing the context type for theme management.
 *
 * - theme - The current theme, either 'light' or 'dark'.
 * - toggleTheme - A function to toggle between light and dark themes.
 */
export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  colorblindMode: 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'high-contrast';
  setColorblindMode: (
    mode: 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'high-contrast',
  ) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export default ThemeContext;
