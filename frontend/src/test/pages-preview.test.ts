// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import pagesConfig, { preparePreviewHtml } from '../../vite.pages.config'

describe('public Pages preview', () => {
  it('removes production analytics and requests no indexing without changing production HTML', () => {
    const original = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')
    const preview = preparePreviewHtml(original)
    expect(original).toContain('googletagmanager.com')
    expect(preview).not.toContain('googletagmanager.com')
    expect(preview).not.toContain('window.dataLayer')
    expect(preview).not.toContain("gtag('config'")
    expect(preview).toContain('<meta name="robots" content="noindex, nofollow" />')
    expect(preview).toContain('<div id="root"></div>')
  })

  it('pins Pages builds to dev and does not advertise an unstaged Mac download', () => {
    const config = pagesConfig({ command: 'build', mode: 'production' })
    expect(config.base).toBe('/fetchhero-ui/')
    expect(config.define?.['import.meta.env.VITE_API_BASE_URL'])
      .toBe(JSON.stringify('https://app-fetchhero-dev.azurewebsites.net/api'))
    expect(config.define?.['import.meta.env.VITE_MAC_DOWNLOAD_URL']).toBe('""')
  })
})
