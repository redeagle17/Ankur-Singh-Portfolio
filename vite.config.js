import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // This repository is hosted at https://redeagle17.github.io/Ankur-Singh-Portfolio/
  base: '/Ankur-Singh-Portfolio/',
});
