import { useContext } from 'react';
import ThemeContext, { ThemeContextType } from '../contexts/ThemeContext';

/**
 * Custom hook to access the ThemeContext.
 *
 * @throws It will throw an error if the `ThemeContext` is null.
 *
 * @returns context - the context value for managing theme state, including `theme` and `toggleTheme`.
 */
const useThemeContext = (): ThemeContextType => {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error('ThemeContext must be used within a ThemeContext.Provider');
  }

  return context;
};

export default useThemeContext;
