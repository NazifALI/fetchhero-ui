import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PricingSection from '../PricingSection';

type ObserverCallback = (entries: Array<{ isIntersecting: boolean }>) => void;
let observers: ObserverCallback[] = [];

beforeEach(() => {
  observers = [];
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: ObserverCallback) {
        observers.push(callback);
      }
      observe() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it('fades the header, both plan cards and the footnote in and out on scroll like the rest of the page', () => {
  vi.stubEnv('VITE_MAC_DOWNLOAD_URL', '/beta/FetchHero-latest.dmg');
  render(<MemoryRouter><PricingSection /></MemoryRouter>);
  const revealed = [screen.getByRole('heading', { name: /Generous free trial/ }).parentElement, screen.getByText('Free Trial').closest('.transition-all'), screen.getByText('Pro').closest('.transition-all')];
  expect(observers).toHaveLength(4);
  for (const element of revealed) expect(element).toHaveClass('opacity-0', 'translate-y-8');
  act(() => observers.forEach((notify) => notify([{ isIntersecting: true }])));
  for (const element of revealed) expect(element).toHaveClass('opacity-100', 'translate-y-0');
  act(() => observers.forEach((notify) => notify([{ isIntersecting: false }])));
  for (const element of revealed) expect(element).toHaveClass('opacity-0');
});

it('leads with the trial, shows both Pro prices via the billing switch, and never starts website checkout', () => {
  vi.stubEnv('VITE_MAC_DOWNLOAD_URL', '/beta/FetchHero-latest.dmg');
  render(<MemoryRouter><PricingSection /></MemoryRouter>);
  expect(screen.getByText('Generous free trial.')).toBeInTheDocument();
  expect(screen.getByText('Then just $5 per month.')).toBeInTheDocument();
  expect(screen.getByText('for 14 days')).toBeInTheDocument();
  expect(screen.getByText('Most popular')).toBeInTheDocument();
  expect(screen.getByText('$59.99')).toBeInTheDocument();
  expect(screen.getByText('About $5 a month · Save 28%')).toBeInTheDocument();
  const toggle = screen.getByRole('switch', { name: 'Yearly billing' });
  expect(toggle).toHaveAttribute('aria-checked', 'true');
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-checked', 'false');
  expect(screen.getByText('$6.99')).toBeInTheDocument();
  expect(screen.getByText('Then just $6.99 per month.')).toBeInTheDocument();
  const links = screen.getAllByRole('link', { name: 'Download for Mac' });
  expect(links).toHaveLength(2);
  for (const link of links) {
    expect(link).toHaveAttribute('href', '/beta/FetchHero-latest.dmg');
    expect(link).toHaveAttribute('download');
  }
  expect(screen.queryByRole('link', { name: /buy|subscribe|sign in/i })).not.toBeInTheDocument();
});

it('preserves the verified-release gate instead of inventing a download artifact', () => {
  vi.stubEnv('VITE_MAC_DOWNLOAD_URL', '');
  render(<MemoryRouter><PricingSection /></MemoryRouter>);
  for (const link of screen.getAllByRole('link', { name: 'Get Early Access' })) {
    expect(link).toHaveAttribute('href', '/early-access');
  }
  expect(screen.queryByRole('link', { name: 'Download for Mac' })).not.toBeInTheDocument();
});
