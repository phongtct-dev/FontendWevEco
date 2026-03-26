import type { ThemeOptions } from '@mui/material/styles';

// Chúng ta lấy type TypographyOptions từ trong ThemeOptions
type TypographyType = NonNullable<ThemeOptions['typography']>;

export const typography: TypographyType = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: { fontWeight: 700, fontSize: '2.5rem' },
  h2: { fontWeight: 700, fontSize: '2rem' },
  h3: { fontWeight: 600, fontSize: '1.75rem' },
  h4: { fontWeight: 600, fontSize: '1.5rem' },
  h5: { fontWeight: 600, fontSize: '1.25rem' },
  h6: { fontWeight: 600, fontSize: '1rem' },
  body1: { fontSize: '1rem', lineHeight: 1.5 },
  body2: { fontSize: '0.875rem', lineHeight: 1.43 },
  button: {
    textTransform: 'none', 
    fontWeight: 600,
  },
};