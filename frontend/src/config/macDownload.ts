export function macDownloadUrl(): string | null {
  const url: unknown = import.meta.env.VITE_MAC_DOWNLOAD_URL;
  if (url === undefined || url === '') return null;
  if (url !== '/beta/FetchHero-latest.dmg') {
    throw new Error('Invalid verified Mac download URL');
  }
  return url;
}

export function macDownloadDescription(): string {
  return macDownloadUrl()
    ? 'Apple silicon (M1 or later), macOS 14+. Open the DMG, drag FetchHero into Applications, then launch it.'
    : 'Join the Mac waitlist. We will email you when a verified download is available.';
}
