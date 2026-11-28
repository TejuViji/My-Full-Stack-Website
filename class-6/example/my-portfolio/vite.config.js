// Settings for Vite (runs and builds the app) and Vitest (runs the tests).
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()], // lets Vite understand React files
  test: {
    environment: "jsdom", // a pretend browser for the tests
  },
});
