import { readFileSync } from "node:fs";
import adapter from "@sveltejs/adapter-static";
import { enhancedImages } from "@sveltejs/enhanced-img";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { prepareProductionRoutes } from "./scripts/production-routes.mjs";

export default defineConfig({
    plugins: [
        tailwindcss(),
        enhancedImages(),
        sveltekit({
            adapter: adapter(),
            compilerOptions: { runes: true },
            preprocess: vitePreprocess(),
            files: {
                routes:
                    process.env.NODE_ENV === "production"
                        ? prepareProductionRoutes(import.meta.dirname)
                        : "src/routes"
            },
            prerender: {
                handleUnseenRoutes: ({ routes, message }) => {
                    // An empty blog collection has no article URLs to generate.
                    const { news } = JSON.parse(readFileSync(".generated/content.json", "utf8"));
                    if (news.length === 0 && routes.every((route) => route === "/blog/[id]"))
                        return;
                    throw new Error(message);
                }
            }
        })
    ]
});
