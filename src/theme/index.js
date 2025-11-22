// src/theme/index.js
// Builds a theme object based on light/dark mode and exposes a theme context.
import { createContext, useContext } from 'react';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { lightColors, darkColors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';

export const getTheme = (mode = 'light') => {
  const colors = mode === 'dark' ? darkColors : lightColors;

  const navigationTheme = mode === 'dark'
    ? {
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: colors.background,
          card: colors.card,
          primary: colors.primary,
          text: colors.textPrimary,
          border: colors.border,
          notification: colors.primary,
        },
      }
    : {
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: colors.background,
          card: colors.card,
          primary: colors.primary,
          text: colors.textPrimary,
          border: colors.border,
          notification: colors.primary,
        },
      };

  return {
    mode,
    colors,
    typography,
    spacing,
    navigationTheme,
  };
};

export const ThemeContext = createContext(getTheme('light'));
export const useAppTheme = () => useContext(ThemeContext);
