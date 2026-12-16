import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ErrorBoundary from './ErrorBoundary';
import { applyTheme, getTheme } from './theme';
import '@fontsource-variable/manrope';
import './index.css';

applyTheme(getTheme());
createRoot(document.getElementById('root')!).render(<React.StrictMode><ErrorBoundary><App /></ErrorBoundary></React.StrictMode>);
