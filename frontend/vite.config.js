import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import sitemap from 'vite-plugin-sitemap';
import path from 'path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { blogPosts } from './src/data/blogPosts.js';
import { projects } from './src/data/projects.js';

const root = fileURLToPath(new URL('.', import.meta.url));

function servePortfolio(server) {
    server.middlewares.use((request, _response, next) => {
        request.url = request.url?.replace(/^\/kishore(?=\?|$)/, '/kishore/index.html');
        next();
    });
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        {
            name: 'kishore-portfolio-route',
            transformIndexHtml(html) {
                const loader = readFileSync(path.join(root, 'kishore/loading.html'), 'utf8');
                return html.replace('<body>', '<body>' + loader);
            },
            configureServer: servePortfolio,
            configurePreviewServer: servePortfolio,
        },
        sitemap({
            hostname: 'https://www.lmksofttech.in',
            dynamicRoutes: [
                '/',
                '/services',
                '/web-development-nagercoil',
                '/mobile-app-development-nagercoil',
                '/custom-software-development-nagercoil',
                '/products',
                '/about',
                '/kishore',
                '/contact',
                '/blog',
                '/nagercoil',
                '/software-company-nagercoil',
                ...blogPosts.map(post => `/blog/${post.slug}`),
                ...projects.map(project => `/products/${project.slug}`)
            ]
        })
    ],
    resolve: {
        alias: {
            '@': path.resolve(root, './src'),
        },
    },
    build: {
        outDir: 'dist',
        sourcemap: false,
        rollupOptions: {
            input: {
                site: path.resolve(root, 'index.html'),
                kishore: path.resolve(root, 'kishore/index.html'),
            },
            output: {
            },
        },
    },
    server: {
        port: 3000,
        open: false,
    },
});
