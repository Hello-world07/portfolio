import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), {
    name: 'inline-entry-css',
    apply: 'build',
    // The shared stylesheet is only ~8 KiB gzipped: inline it without making
    // rendering wait for a separate CSS request or introducing a flash of styles.
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        return html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (tag, href) => {
          const asset = context.bundle?.[href.replace(/^\//, '')]
          return asset?.type === 'asset' && href.endsWith('.css')
            ? `<style>${String(asset.source).replace(/<\/style/gi, '<\\/style')}</style>`
            : tag
        })
      },
    },
  }],
})
