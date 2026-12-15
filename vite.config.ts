import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Relative asset paths, so the same build works at kdlydia.github.io
// and under www.mit.edu/~lydiakd/.
export default defineConfig({
  base: "./",
  plugins: [tailwindcss()],
});
