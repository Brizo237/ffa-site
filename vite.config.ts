import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Build for older Android phones as well as new ones.
export default defineConfig({ plugins: [react()], build: { target: 'es2017', cssTarget: 'chrome61' } });
