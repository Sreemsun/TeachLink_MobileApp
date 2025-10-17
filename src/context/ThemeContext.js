import React, {createContext, useState, useContext} from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({children}) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const theme = {
    isDarkMode,
    colors: {
      // Background colors
      background: isDarkMode ? '#121212' : '#F9FAFB',
      card: isDarkMode ? '#1E1E1E' : '#FFFFFF',
      surface: isDarkMode ? '#2C2C2C' : '#F3F4F6',
      
      // Text colors
      text: isDarkMode ? '#FFFFFF' : '#111827',
      textSecondary: isDarkMode ? '#B0B0B0' : '#6B7280',
      textTertiary: isDarkMode ? '#808080' : '#9CA3AF',
      
      // Primary colors
      primary: '#8B1538', // Maroon - same in both modes
      primaryLight: isDarkMode ? '#A01B44' : '#EEF2FF',
      
      // Status colors
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
      
      // Border colors
      border: isDarkMode ? '#3C3C3C' : '#E5E7EB',
      divider: isDarkMode ? '#2C2C2C' : '#F3F4F6',
      
      // Input colors
      inputBackground: isDarkMode ? '#2C2C2C' : '#FFFFFF',
      inputBorder: isDarkMode ? '#3C3C3C' : '#E5E7EB',
      inputPlaceholder: isDarkMode ? '#808080' : '#9CA3AF',
    },
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{theme, toggleTheme, isDarkMode, setIsDarkMode}}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
