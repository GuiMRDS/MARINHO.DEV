// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://marinho-dev.vercel.app',
    // Português na raiz (/), inglês em /en/ e espanhol em /es/.
    // Textos em src/i18n; a escolha automática pelo idioma do navegador fica em src/layouts/Layout.astro.
    i18n: {
        defaultLocale: 'pt',
        locales: ['pt', 'en', 'es'],
        routing: { prefixDefaultLocale: false },
    },
});
