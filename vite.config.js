import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// base './' + hash routing: the built folder works on GitHub Pages (any repo name), any sub-folder, or a domain root.
export default defineConfig({ base: "./", plugins: [react()] });
