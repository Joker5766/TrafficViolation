import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('cyberpunk'); // 'cyberpunk' | 'light'

  useEffect(() => {
    if (theme === 'cyberpunk') {
      document.documentElement.classList.add('cyberpunk');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('cyberpunk');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'cyberpunk' ? 'light' : 'cyberpunk');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

