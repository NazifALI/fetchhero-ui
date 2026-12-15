import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import DashboardPage from '../DashboardPage';
import type { InferenceModelsResponse, InferenceUsageSummary } from '../../types/inference';

interface MockQuery<T> {
  data?: T;
  isLoading: boolean;
  isError: boolean;
  error: unknown;
}

const mockUsageQuery = vi.fn<() => MockQuery<InferenceUsageSummary>>();
const mockModelsQuery = vi.fn<() => MockQuery<InferenceModelsResponse>>();
const mockLogout = vi.fn();

vi.mock('../../hooks/useInference', () => ({
  useInferenceUsage: () => mockUsageQuery(),
  useInferenceModels: () => mockModelsQuery(),
}));

vi.mock('../../stores/authStore', () => ({
  useAuthStore: (selector: (state: {
    user: { id: string; email: string; name: string; createdAt: string; updatedAt: string };
    logout: () => void;
  }) => unknown) => selector({
    user: {
      id: 'user-1',
      email: 'user@example.com',
      name: 'Test User',
      createdAt: '2026-09-01T00:00:00Z',
      updatedAt: '',
    },
    logout: mockLogout,
  }),
}));

const baseUsage: InferenceUsageSummary = {
  period_start: '2026-09-01T00:00:00Z',
  period_end: '2026-10-01T00:00:00Z',
  total_requests: 3,
  prompt_tokens: 1200,
  completion_tokens: 300,
  total_tokens: 1500,
  estimated_requests: 1,
  estimated_tokens: 250,
  quota_tokens: 10000,
  remaining_tokens: 8500,
  requests_per_minute_limit: 20,
};

const baseModels: InferenceModelsResponse = {
  default_model: 'simple',
  models: [
    {
      id: 'simple',
      display_name: 'FetchHero Cloud Simple',
      capability_note: 'Fast relay model.',
    },
    {
      id: 'complex',
      display_name: 'FetchHero Cloud Complex',
      capability_note: 'Analysis relay model.',
    },
  ],
};

function renderDashboard() {
  return render(
    <HelmetProvider>
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe('DashboardPage', () => {
  afterEach(() => vi.unstubAllEnvs());

  beforeEach(() => {
    vi.stubEnv('VITE_MAC_DOWNLOAD_URL', '');
    vi.clearAllMocks();
    mockUsageQuery.mockReturnValue({ data: baseUsage, isLoading: false, isError: false, error: null });
    mockModelsQuery.mockReturnValue({ data: baseModels, isLoading: false, isError: false, error: null });
  });

  it.each(['', '/beta/FetchHero-latest.dmg'])('uses the same download state for both account CTAs: %s', (url) => {
    vi.stubEnv('VITE_MAC_DOWNLOAD_URL', url);
    renderDashboard();
    const links = screen.getAllByRole('link', { name: url ? 'Download for Mac' : 'Get Early Access' });
    expect(links).toHaveLength(2);
    for (const link of links) expect(link).toHaveAttribute('href', url || '/early-access');
  });

  it('renders inference usage and profile details', () => {
    renderDashboard();

    expect(screen.getByText('Inference usage')).toBeInTheDocument();
    expect(screen.getByText('Cloud requests')).toBeInTheDocument();
    expect(screen.getByText('1,500')).toBeInTheDocument();
    expect(screen.getByText('8,500 of 10,000 tokens remaining')).toBeInTheDocument();
    expect(screen.getByText('user@example.com')).toBeInTheDocument();
    expect(screen.getByText('Billing groundwork')).toBeInTheDocument();
  });

  it('shows empty usage state', () => {
    mockUsageQuery.mockReturnValue({
      data: { ...baseUsage, total_requests: 0, prompt_tokens: 0, completion_tokens: 0, total_tokens: 0, remaining_tokens: 10000 },
      isLoading: false,
      isError: false,
      error: null,
    });

    renderDashboard();

    expect(screen.getByText('No cloud usage yet')).toBeInTheDocument();
  });

  it('shows quota exceeded state', () => {
    mockUsageQuery.mockReturnValue({
      data: { ...baseUsage, total_tokens: 10000, remaining_tokens: 0 },
      isLoading: false,
      isError: false,
      error: null,
    });

    renderDashboard();

    expect(screen.getByText('Monthly quota exceeded')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    mockUsageQuery.mockReturnValue({ data: undefined, isLoading: true, isError: false, error: null });

    const { container } = renderDashboard();

    expect(container.querySelector('svg.animate-spin')).toBeInTheDocument();
  });
});
