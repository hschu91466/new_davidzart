import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost",
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/api/, "/Sites/production/davidschu_new/public/api"),
      },
    },
  },
  build: {
    // Build straight into the web root, next to api/
    outDir: "../public",
    // Never empty public/; it holds api/, .htaccess, and .user.ini
    emptyOutDir: false,
  },
});
