import type { Theme, ThemeOptions } from '@mui/material/styles';
import { createTheme} from '@mui/material/styles';


import { lightPalette, darkPalette } from './palette';
import { typography } from './typography';

export const createAppTheme = (mode: 'light' | 'dark'): Theme => {
  const themeOptions: ThemeOptions = {
    palette: mode === 'light' ? lightPalette : darkPalette,
    typography: typography,
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
    },
  };

  return createTheme(themeOptions);
};