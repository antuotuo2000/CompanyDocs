import { lazy, Suspense, useMemo, useState } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { Navigate, Route, Routes } from 'react-router-dom';
import { createAppTheme } from './theme/theme';
import { HomePage } from './pages/HomePage';
import { DocsPage } from './pages/DocsPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { VersionsPage } from './pages/VersionsPage';
import { STUDIO_ENABLED } from './config';
import { LanguageProvider } from './i18n/LanguageContext';

// Studio is only bundled when enabled; the public docs/ build drops it entirely.
const StudioPage = STUDIO_ENABLED
  ? lazy(() => import('./pages/StudioPage').then((m) => ({ default: m.StudioPage })))
  : null;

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
      return next;
    });
  };

  return (
    <LanguageProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Routes>
          <Route path="/" element={<HomePage mode={mode} onToggleMode={toggleMode} />} />
          <Route path="/companies" element={<CompaniesPage mode={mode} onToggleMode={toggleMode} />} />
          <Route path="/versions/:ticker?" element={<VersionsPage mode={mode} onToggleMode={toggleMode} />} />
          {StudioPage && (
            <Route
              path="/studio/:dimensionId?/:ticker?/:articleSlug?"
              element={
                <Suspense fallback={null}>
                  <StudioPage mode={mode} onToggleMode={toggleMode} />
                </Suspense>
              }
            />
          )}
          <Route
            path="/docs/:dimensionId/:ticker/:articleSlug?"
            element={<DocsPage mode={mode} onToggleMode={toggleMode} />}
          />
          <Route path="/docs" element={<Navigate to="/docs/business-model/AAPL" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ThemeProvider>
    </LanguageProvider>
  );
}
