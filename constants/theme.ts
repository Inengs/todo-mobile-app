// constants/theme.ts

export const COLORS = {
  light: {
    primary: "#6C63FF",
    primaryDark: "#5850E6",
    background: "#F8F9FE",
    cardBackground: "#FFFFFF",
    text: "#2D3748",
    textSecondary: "#718096",
    border: "#E2E8F0",
    checkboxBorder: "#CBD5E0",
    checkboxChecked: "#6C63FF",
    danger: "#F56565",
    success: "#48BB78",
    shadow: "#000000",
    inputBackground: "#FFFFFF",
    placeholderText: "#A0AEC0",
    gradient1: "#E9D5FF",
    gradient2: "#BFDBFE",
  },
  dark: {
    primary: "#8B7FF4",
    primaryDark: "#7C70E0",
    background: "#0F0F23",
    cardBackground: "#1A1A2E",
    text: "#F7FAFC",
    textSecondary: "#A0AEC0",
    border: "#2D3748",
    checkboxBorder: "#4A5568",
    checkboxChecked: "#8B7FF4",
    danger: "#FC8181",
    success: "#68D391",
    shadow: "#000000",
    inputBackground: "#2D3748",
    placeholderText: "#718096",
    gradient1: "#1A1A2E",
    gradient2: "#2D1B69",
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FONT_SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  title: 28,
};

export const BORDER_RADIUS = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 9999,
};

export const SHADOWS = {
  light: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  dark: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
};

export type Theme = typeof COLORS.light;
export type ThemeMode = "light" | "dark";
