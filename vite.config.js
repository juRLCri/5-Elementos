import { defineConfig } from "vite";

import HtmlCssPurgePlugin from "vite-plugin-purgecss";

export default defineConfig(
    {
        appType: 'mpa',
        base: '/Perfil-Actualizado/',
        plugins: [
            HtmlCssPurgePlugin(),
        ]
    }
);