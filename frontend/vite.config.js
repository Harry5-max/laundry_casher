import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Konfigurasi Vite untuk React UI.
// Semua request ke "/api" otomatis diteruskan ke server backend di port 3001.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
