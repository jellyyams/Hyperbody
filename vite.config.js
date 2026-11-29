import process from "node:process";
import adapter from "@sveltejs/adapter-static";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    svelte({
      adapter: adapter({
        fallback: "404.html",
      }),
      paths: {
        base: process.argv.includes("dev") ? "" : process.env.BASE_PATH
      },
    }),
  ],
});
