import type { PaletteOptions } from '@mui/material/styles';

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: '#1877d2',
    light: '#59a7fd',
    dark: '#0a62b1',
    contrastText: '#ffffff',
  },
  background: {
    default: '#eaeff5',
    paper: '#ffffff',
  },
  text: {
    primary: '#2a2e33',
    secondary: '#72777c',
  },
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: '#1e91ff',
    light: '#60aafe',
    dark: '#0d5599',
    contrastText: '#ffffff',
  },
  background: {
    default: '#13161b',
    paper: '#1f2327',
  },
  text: {
    primary: '#b9bec4',
    secondary: '#8c9197',
  },
};