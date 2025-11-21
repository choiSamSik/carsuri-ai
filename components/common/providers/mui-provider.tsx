'use client';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, StyledEngineProvider } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2196f3', // 원하는 색상으로 변경 가능
    },
    secondary: {
      main: '#4caf50',
    },
  },
  components: {
    // Tailwind와 호환되도록 설정
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
  },
});

interface MuiProviderProps {
  children: React.ReactNode;
}

export default function MuiProvider({ children }: MuiProviderProps) {
  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </StyledEngineProvider>
  );
}