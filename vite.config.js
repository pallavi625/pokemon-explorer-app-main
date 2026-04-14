import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    // Enable SPA fallback for React Router
    historyApiFallback: true,
  },
  build: {
    outDir: "dist"
  }
});
