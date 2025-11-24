import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import laravel from "laravel-vite-plugin";
// import tailwind from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        // tailwind(),
        react(),
        laravel({
            input: ["resources/css/app.css", "resources/js/main.tsx"],
            refresh: true,
        }),
    ],
    server: {
        host: "127.0.0.1",
        port: 5173,
        hmr: {
            host: "127.0.0.1",
            clientPort: 5173,
        },
    },
});
