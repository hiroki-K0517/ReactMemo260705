import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App';

const theme = createTheme({
  palette: {
    background: {
      default: '#fafafa',
    },
  },
  typography: {
    fontSize: 13,
  },
});

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  // ※ StrictModeは開発中に意図的にレンダリングを2回走らせるためここでは外しています
  // 本番では <React.StrictMode> で包むことを推奨
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>
);
