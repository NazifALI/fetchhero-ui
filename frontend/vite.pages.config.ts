import { defineConfig, mergeConfig } from 'vite'
import sharedConfig from './vite.config'

export function preparePreviewHtml(html: string): string {
  return html
    .replace(/<script\b[^>]*src="https:\/\/www\.googletagmanager\.com\/[^"]*"[^>]*><\/script>/g, '')
    .replace(/<script>\s*window\.dataLayer[\s\S]*?<\/script>/g, '')
    .replace('</head>', '<meta name="robots" content="noindex, nofollow" />\n  </head>')
}

export default defineConfig((env) => mergeConfig(sharedConfig(env), {
  base: '/fetchhero-ui/',
  define: {
    'import.meta.env.VITE_API_BASE_URL': JSON.stringify('https://app-fetchhero-dev.azurewebsites.net/api'),
    'import.meta.env.VITE_MAC_DOWNLOAD_URL': JSON.stringify(''),
  },
  plugins: [{
    name: 'fetchhero-public-preview',
    transformIndexHtml: preparePreviewHtml,
  }],
}))
