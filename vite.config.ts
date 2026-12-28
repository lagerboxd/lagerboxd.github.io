import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Served from the root of lagerboxd.github.io, so the default base of "/" is right.
export default defineConfig({ plugins: [react()] });
