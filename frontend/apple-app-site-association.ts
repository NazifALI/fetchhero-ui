export function appleAppSiteAssociation(teamID: string | undefined) {
  const team = teamID?.trim()
  if (team && !/^[A-Z0-9]{10}$/.test(team)) {
    throw new Error('APPLE_TEAM_ID must be the 10-character Apple Developer Team ID.')
  }
  return {
    webcredentials: {
      apps: team ? [`${team}.com.fetchhero.FetchHero`] : [],
    },
  }
}
