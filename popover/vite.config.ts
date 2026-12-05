import fs from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, searchForWorkspaceRoot } from "vite";

/**
 * Vite builds: the homepage and the React demos (multi page - every demo is a real html file).
 *
 * Vanilla demos (demo/vanilla) and the skill (skills/popover-api) are NOT processed by Vite build:
 * scripts/assemble.ts copies them to dist/ as they are (native ES modules, no bundler).
 *
 * Ports: DEV_PORT / PROD_PORT are defined in ../xx.ts (xx dev, xx prod).
 */
const reactPages = fs
  .readdirSync("demo/react")
  .filter((name) => name.endsWith(".html"))
  .map((name) => `demo/react/${name}`);

export default defineConfig({
  base: "./",
  plugins: [react()],
  // ../skills/popover-api/*.tsx lives outside of this directory, so outside of its node_modules: take React from here
  resolve: { dedupe: ["react", "react-dom"] },
  server: {
    port: Number(process.env.DEV_PORT || 5183),
    strictPort: true,
    fs: {
      // skills/ is a symlink to ../skills (the directory of the skill, outside of this project):
      // the files are served from their real place
      allow: [searchForWorkspaceRoot(process.cwd()), "../skills"],
    },
  },
  optimizeDeps: {
    entries: reactPages,
  },
  build: {
    rollupOptions: {
      input: ["index.html", "guide.html", ...reactPages],
    },
  },
});
