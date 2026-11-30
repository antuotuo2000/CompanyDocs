import { lazy, Suspense, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import LinearProgress from '@mui/material/LinearProgress';
import { ThemeProvider } from '@mui/material/styles';
import { Navigate, Route, Routes } from 'react-router-dom';
import { createAppTheme } from './theme/theme';
import { STUDIO_ENABLED } from './config';
import { LanguageProvider } from './i18n/LanguageContext';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const DocsPage = lazy(() =>
  import('./pages/DocsPage').then((m) => ({ default: m.DocsPage })),
);
const CompaniesPage = lazy(() =>
  import('./pages/CompaniesPage').then((m) => ({ default: m.CompaniesPage })),
);
const VersionsPage = lazy(() =>
  import('./pages/VersionsPage').then((m) => ({ default: m.VersionsPage })),
);

// Studio is only bundled when enabled; the public docs/ build drops it entirely.
const StudioPage = STUDIO_ENABLED
  ? lazy(() => import('./pages/StudioPage').then((m) => ({ default: m.StudioPage })))
  : null;

export function prefetchDocsRoute() {
  void import('./pages/DocsPage');
}

export function prefetchCompaniesRoute() {
  void import('./pages/CompaniesPage');
}

function RouteFallback() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <LinearProgress
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          zIndex: 1400,
          bgcolor: 'transparent',
        }}
      />
    </Box>
  );
}

export default function App() {
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('gptdocs-theme-mode');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const toggleMode = () => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('gptdocs-theme-mode', next);
      document.documentElement.style.backgroundColor = next === 'dark' ? '#0F1214' : '#FFFFFF';
      return next;
    });
  };

  return (
    <LanguageProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage mode={mode} onToggleMode={toggleMode} />} />
            <Route path="/companies" element={<CompaniesPage mode={mode} onToggleMode={toggleMode} />} />
            <Route path="/versions/:ticker?" element={<VersionsPage mode={mode} onToggleMode={toggleMode} />} />
            {StudioPage && (
              <Route
                path="/studio/:dimensionId?/:ticker?/:articleSlug?"
                element={<StudioPage mode={mode} onToggleMode={toggleMode} />}
              />
            )}
            <Route
              path="/docs/:dimensionId/:ticker/:articleSlug?"
              element={<DocsPage mode={mode} onToggleMode={toggleMode} />}
            />
            <Route path="/docs" element={<Navigate to="/docs/business-model/AAPL" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ThemeProvider>
    </LanguageProvider>
  );
}
