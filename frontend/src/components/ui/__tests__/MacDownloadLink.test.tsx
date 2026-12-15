import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MacDownloadLink from '../MacDownloadLink';
import Sidebar from '../../layout/Sidebar';
import { macDownloadDescription, macDownloadUrl } from '../../../config/macDownload';

vi.mock('../../../hooks/useAuth', () => ({
  useAuth: () => ({ user: null, logout: vi.fn() }),
}));

afterEach(() => vi.unstubAllEnvs());

describe.each(['', '/beta/FetchHero-latest.dmg'])('Mac downloads with URL %s', (url) => {
  beforeEach(() => vi.stubEnv('VITE_MAC_DOWNLOAD_URL', url));

  it('uses a real downloadable anchor only when the verified release is configured', () => {
    render(<MemoryRouter><MacDownloadLink className="button" /></MemoryRouter>);
    const link = screen.getByRole('link', { name: url ? 'Download for Mac' : 'Get Early Access' });
    expect(link).toHaveAttribute('href', url || '/early-access');
    if (url) {
      expect(link).toHaveAttribute('download');
      expect(macDownloadDescription()).toContain('drag FetchHero into Applications');
    } else {
      expect(link).not.toHaveAttribute('download');
      expect(macDownloadDescription()).toContain('waitlist');
    }
  });

  it('keeps the account sidebar consistent with the shared download state', () => {
    render(<MemoryRouter><Sidebar open onClose={vi.fn()} /></MemoryRouter>);
    expect(screen.getByRole('link', { name: url ? 'Download for Mac' : 'Get Early Access' }))
      .toHaveAttribute('href', url || '/early-access');
    expect(screen.queryByText('Waitlist placeholder')).not.toBeInTheDocument();
  });
});

it.each(['https://untrusted.example/app.dmg', '/beta/../app.dmg', '/beta/FetchHero-0.2.0.zip', '/beta/FetchHero-0.2.0.dmg'])(
  'rejects invalid download configuration %s',
  (url) => {
    vi.stubEnv('VITE_MAC_DOWNLOAD_URL', url);
    expect(macDownloadUrl).toThrow('Invalid verified Mac download URL');
  },
);
