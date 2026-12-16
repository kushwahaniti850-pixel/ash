import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    TanStackRouterVite({
      routesDirectory: "./src/routes",
      generatedRouteTree: "./src/routeTree.gen.ts",
    }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  server: {
    port: 5173,
    proxy: {
      "/aash": {
        target: "https://erp.aashlogistics.com",
        changeOrigin: true,
        secure: false,
      },
      "/aashwebapi": {
        target: "https://aashlogistics.com",
        changeOrigin: true,
        secure: false,
      }
    }
  }
});
