import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: "prompt",
            injectRegister: null,
            includeAssets: [
                "favicon.svg",
                "apple-touch-icon.png",
                "pwa-192x192.png",
                "pwa-512x512.png",
            ],
            manifest: {
                id: "/noor-mon-tasbih/",
                name: "NOOR – Mon Tasbih",
                short_name: "NOOR",
                description: "NOOR — un tasbih numérique personnel pour vos invocations quotidiennes.",
                lang: "fr",
                dir: "ltr",
                theme_color: "#064e3b",
                background_color: "#f4f6ef",
                display: "standalone",
                orientation: "portrait-primary",
                scope: "/noor-mon-tasbih/",
                start_url: "/noor-mon-tasbih/",
                icons: [
                    {
                        src: "pwa-192x192.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "pwa-512x512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
            },
            workbox: {
                cleanupOutdatedCaches: true,
                clientsClaim: true,
                globPatterns: ["**/*.{js,css,html,svg,png,ico,webmanifest}"],
                navigateFallback: "/noor-mon-tasbih/index.html",
                navigateFallbackAllowlist: [/^\/noor-mon-tasbih\/(?:$|\?.*)/],
                runtimeCaching: [
                    {
                        urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
                        handler: "StaleWhileRevalidate",
                        options: {
                            cacheName: "google-fonts-stylesheets",
                        },
                    },
                    {
                        urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
                        handler: "CacheFirst",
                        options: {
                            cacheName: "google-fonts-webfonts",
                            expiration: {
                                maxEntries: 20,
                                maxAgeSeconds: 60 * 60 * 24 * 365,
                            },
                            cacheableResponse: {
                                statuses: [0, 200],
                            },
                        },
                    },
                ],
            },
        }),
    ],
    base: "/noor-mon-tasbih/",
});
