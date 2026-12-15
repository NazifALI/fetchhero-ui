import { describe, expect, it } from 'vitest'
import { appleAppSiteAssociation } from '../../apple-app-site-association'

describe('Apple associated domain', () => {
  it('links only the signed FetchHero app for the configured team', () => {
    expect(appleAppSiteAssociation('ABC123DE45')).toEqual({
      webcredentials: { apps: ['ABC123DE45.com.fetchhero.FetchHero'] },
    })
  })

  it('does not authorize any app without an Apple team', () => {
    expect(appleAppSiteAssociation(undefined).webcredentials.apps).toEqual([])
    expect(appleAppSiteAssociation('  ').webcredentials.apps).toEqual([])
  })

  it('rejects a malformed team instead of publishing a broken association', () => {
    expect(() => appleAppSiteAssociation('placeholder')).toThrow('APPLE_TEAM_ID')
    expect(() => appleAppSiteAssociation('ABC123DE45.other.app')).toThrow('APPLE_TEAM_ID')
  })
})
