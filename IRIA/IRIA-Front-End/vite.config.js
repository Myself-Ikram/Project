import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          '@primary-color': '#7d2ae8', // Change this to your desired color
        },
        javascriptEnabled: true,
      },
    },
  },
  server: {
    host: true, // Allows access via the local network IP
    port: 5173, // You can change this port if needed
  },
});
