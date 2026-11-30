import { createTheme, type PaletteMode } from '@mui/material/styles';

export const blue = {
  50: '#F0F7FF',
  100: '#C2E0FF',
  200: '#99CCF3',
  300: '#66B2FF',
  400: '#3399FF',
  500: '#007FFF',
  600: '#0072E5',
  700: '#0059B2',
  800: '#004C99',
  900: '#003A75',
};

export const grey = {
  50: '#F3F6F9',
  100: '#E5EAF2',
  200: '#DAE2ED',
  300: '#C7D0DD',
  400: '#B0B8C4',
  500: '#9DA8B7',
  600: '#6B7A90',
  700: '#434D5B',
  800: '#303740',
  900: '#1C2025',
};

export function createAppTheme(mode: PaletteMode) {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? blue[400] : blue[500],
        light: blue[300],
        dark: blue[600],
        contrastText: '#FFFFFF',
      },
      background: {
        default: isDark ? '#0F1214' : '#FFFFFF',
        paper: isDark ? '#141A1F' : '#FFFFFF',
      },
      text: {
        primary: isDark ? '#F3F6F9' : '#1A2027',
        secondary: isDark ? '#B0B8C4' : '#3E5060',
      },
      divider: isDark ? 'rgba(194, 224, 255, 0.12)' : '#E5EAF2',
    },
    typography: {
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"SF Pro Text"',
        '"PingFang SC"',
        '"Hiragino Sans GB"',
        '"Microsoft YaHei"',
        '"Segoe UI"',
        'sans-serif',
      ].join(','),
      h1: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Microsoft YaHei", sans-serif',
        fontWeight: 800,
        letterSpacing: '-0.025em',
        lineHeight: 1.12,
      },
      h2: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Microsoft YaHei", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.2,
      },
      h3: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Microsoft YaHei", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.015em',
      },
      h4: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Microsoft YaHei", sans-serif',
        fontWeight: 700,
      },
      h5: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Microsoft YaHei", sans-serif',
        fontWeight: 700,
      },
      h6: {
        fontWeight: 600,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontSize: '0.9375rem',
            fontWeight: 600,
            lineHeight: 1.25,
            padding: '8px 12px 10px 14px',
            transition: 'all 120ms ease-in',
            '& .MuiButton-endIcon': {
              marginLeft: 4,
              transition: 'transform 200ms ease',
            },
            '&:hover .MuiButton-endIcon': {
              transform: 'translateX(2px)',
            },
          },
          containedPrimary: {
            color: '#FFFFFF',
            backgroundColor: 'hsl(210, 100%, 45%)',
            backgroundImage: 'none',
            border: '1px solid hsl(210, 100%, 42%)',
            textShadow: '0 1px 1px hsla(200, 10%, 4%, 0.6)',
            boxShadow: [
              'hsla(210, 100%, 60%, 0.5) 0 1px 0 inset',
              'hsla(210, 100%, 30%, 0.4) 0 -1px 0 1px inset',
              'hsla(200, 10%, 4%, 0.1) 0 2px 4px 0',
            ].join(', '),
            '&:hover': {
              backgroundColor: 'hsl(210, 100%, 38%)',
              backgroundImage: 'none',
              borderColor: 'hsl(210, 100%, 30%)',
              boxShadow: 'none',
            },
            '&:active': {
              backgroundColor: 'hsl(210, 100%, 30%)',
              borderColor: 'hsl(210, 100%, 42%)',
              boxShadow: 'hsla(210, 100%, 23%, 0.7) 0 1px 0 1px inset',
            },
          },
          outlined: {
            borderColor: isDark ? 'rgba(194, 224, 255, 0.22)' : '#CDD7E1',
            backgroundColor: isDark ? 'rgba(20, 26, 31, 0.6)' : '#FFFFFF',
            boxShadow: isDark
              ? 'inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.3)'
              : 'hsla(210, 20%, 98%, 0.8) 0 1px 0 inset, hsla(215, 15%, 75%, 0.4) 0 -1px 0 1px inset, hsla(200, 10%, 4%, 0.05) 0 1px 3px 0',
            '&:hover': {
              borderColor: isDark ? '#3399FF' : '#99CCF3',
              backgroundColor: isDark ? 'rgba(0, 127, 255, 0.1)' : '#F5F9FF',
              boxShadow: 'none',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isDark ? '#141A1F' : '#FFFFFF',
          },
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? '#141A1F' : '#FFFFFF',
            opacity: 1,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },
    },
  });
}
