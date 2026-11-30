import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('/node_modules/react/') ||
              id.includes('/node_modules/react-dom/') ||
              id.includes('/node_modules/scheduler/')
            ) {
              return 'react-vendor';
            }
            if (id.includes('/node_modules/react-router')) {
              return 'router-vendor';
            }
            if (id.includes('/node_modules/@mui/icons-material/')) {
              return 'mui-icons';
            }
            return 'mui-vendor';
          }
          if (
            id.includes('/src/data/importedVersions') ||
            id.includes('/src/data/masterArchiveVersions') ||
            id.includes('/src/i18n/importedVersionLocale') ||
            id.includes('/src/i18n/masterArchiveLocale')
          ) {
            return 'data-versions';
          }
          if (
            id.includes('/src/data/extendedCompanies') ||
            id.includes('/src/i18n/extendedCompanyLocale')
          ) {
            return 'data-companies';
          }
          return undefined;
        },
      },
    },
  },
});
