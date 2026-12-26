import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA, type ManifestOptions } from 'vite-plugin-pwa'
import path from 'path'

type LocalizedText =
  | string

  | { value: string; lang?: string; dir?: 'ltr' | 'rtl' | 'auto' }

type LocalizedManifest = Partial<ManifestOptions> & {
  name_localized?: Record<string, LocalizedText>
  short_name_localized?: Record<string, LocalizedText>
  description_localized?: Record<string, LocalizedText>
}

const sharedManifest: LocalizedManifest = {
  id: '/',
  scope: '/',
  lang: 'en',
  dir: 'ltr',
  name: 'Gavel',
  short_name: 'Gavel',
  description: 'The all-in-one platform for Assembly operations',
  theme_color: '#109AED',
  background_color: '#000000',
  display: 'standalone',
  orientation: 'natural',
  categories: ['utility'],
  start_url: '/',
  name_localized: {
    en: 'Gavel',
    fr: 'Gavel',
    de: 'Gavel',
    es: 'Gavel',
    it: 'Gavel',
  },
  short_name_localized: {
    en: 'Gavel',
    fr: 'Gavel',
    de: 'Gavel',
    es: 'Gavel',
    it: 'Gavel',
  },
  description_localized: {
    en: 'The all-in-one platform for Assembly operations',
    fr: 'La plateforme tout-en-un pour les opérations d’assemblage',
    de: 'Die Komplettplattform für Montageprozesse',
    es: 'La plataforma integral para operaciones de ensamblaje',
    it: 'La piattaforma all-in-one per le operazioni di assemblaggio',
  },
  icons: [
    { src: '/icons/icon-48x48.png', sizes: '48x48', type: 'image/png' },
    { src: '/icons/icon-72x72.png', sizes: '72x72', type: 'image/png' },
    { src: '/icons/icon-96x96.png', sizes: '96x96', type: 'image/png' },
    { src: '/icons/icon-128x128.png', sizes: '128x128', type: 'image/png' },
    { src: '/icons/icon-144x144.png', sizes: '144x144', type: 'image/png' },
    { src: '/icons/icon-152x152.png', sizes: '152x152', type: 'image/png' },
    {
      src: '/icons/icon-180x180.png',
      sizes: '180x180',
      type: 'image/png',
      purpose: 'any maskable',
    },
    {
      src: '/icons/icon-192x192.png',
      sizes: '192x192',
      type: 'image/png',
      purpose: 'any maskable',
    },
    {
      src: '/icons/icon-256x256.png',
      sizes: '256x256',
      type: 'image/png',
      purpose: 'any maskable',
    },
    {
      src: '/icons/icon-384x384.png',
      sizes: '384x384',
      type: 'image/png',
      purpose: 'any maskable',
    },
    {
      src: '/icons/icon-512x512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'any maskable',
    },
  ],
}

function localizedManifestsPlugin(): Plugin {
  const locales = Object.keys(sharedManifest.description_localized ?? {})
  return {
    name: 'localized-manifests',
    generateBundle() {
      for (const locale of locales) {
        const desc = sharedManifest.description_localized?.[locale]
        const name = sharedManifest.name_localized?.[locale]
        const shortName = sharedManifest.short_name_localized?.[locale]
        this.emitFile({
          type: 'asset',
          fileName: `manifest.${locale}.webmanifest`,
          source: JSON.stringify(
            {
              ...sharedManifest,
              lang: locale,
              name: typeof name === 'string' ? name : name?.value ?? sharedManifest.name,
              short_name:
                typeof shortName === 'string'
                  ? shortName
                  : shortName?.value ?? sharedManifest.short_name,
              description:
                typeof desc === 'string' ? desc : desc?.value ?? sharedManifest.description,
            },
            null,
            2,
          ),
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'icons/favicon.ico',
        'icons/icon-152x152.png',
        'icons/icon-180x180.png',
        'icons/icon-192x192.png',
        'icons/icon-512x512.png',
      ],
      manifest: sharedManifest as Partial<ManifestOptions>,
      workbox: {
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/api'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24,
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
    localizedManifestsPlugin(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
