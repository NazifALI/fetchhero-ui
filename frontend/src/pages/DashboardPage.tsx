import { isAxiosError } from 'axios';
import { Helmet } from 'react-helmet-async';
import Spinner from '../components/ui/Spinner';
import { useInferenceModels, useInferenceUsage } from '../hooks/useInference';
import { useAuthStore } from '../stores/authStore';
import type { InferenceLimitErrorPayload, InferenceUsageSummary } from '../types/inference';
import MacDownloadLink from '../components/ui/MacDownloadLink';
import { macDownloadDescription } from '../config/macDownload';

const usageStats = [
  { key: 'total_requests', label: 'Cloud requests', accent: 'text-orange-500' },
  { key: 'prompt_tokens', label: 'Prompt tokens', accent: 'text-sky-500' },
  { key: 'completion_tokens', label: 'Completion tokens', accent: 'text-amber-500' },
  { key: 'total_tokens', label: 'Total tokens', accent: 'text-navy-700' },
] as const;

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

function getErrorCopy(error: unknown): { title: string; message: string } {
  if (isAxiosError<InferenceLimitErrorPayload>(error) && error.response?.status === 429) {
    return {
      title: 'Inference limit reached',
      message: error.response.data?.message ?? 'Your inference quota or rate limit has been reached.',
    };
  }

  return {
    title: 'Usage unavailable',
    message: 'We could not load your inference usage. Please refresh or try again shortly.',
  };
}

function getQuotaPercent(usage: InferenceUsageSummary): number {
  if (usage.quota_tokens <= 0) return 0;
  return Math.min(100, Math.round((usage.total_tokens / usage.quota_tokens) * 100));
}

function StatCard({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-orange-300/50 hover:shadow-xl hover:shadow-orange-100/40">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className={`mt-3 text-3xl font-bold tracking-tight ${accent}`}>{formatNumber(value)}</p>
    </div>
  );
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const usageQuery = useInferenceUsage();
  const modelsQuery = useInferenceModels();
  const usage = usageQuery.data;
  const quotaPercent = usage ? getQuotaPercent(usage) : 0;
  const hasNoUsage = usage?.total_requests === 0;
  const hasQuota = usage ? usage.quota_tokens >= 0 : false;
  const quotaExceeded = usage ? hasQuota && usage.remaining_tokens <= 0 : false;
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="min-h-full bg-gradient-to-br from-orange-50/40 via-white to-sky-50/60">
      <Helmet>
        <title>Account Portal — FetchHero</title>
        <meta name="description" content="FetchHero account portal for profile, inference usage, quota, and billing groundwork." />
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700">
              <span className="text-base">✦</span>
              Account portal
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Welcome back,{' '}
              <span className="italic bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text px-1 text-transparent">
                {firstName}
              </span>
            </h1>
            <p className="mt-2 max-w-2xl text-gray-600">
              Manage your FetchHero account, monitor metered cloud inference, and get ready for the local-first Mac app.
            </p>
          </div>
          <MacDownloadLink
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-orange-400/25 transition-all hover:scale-[1.02] hover:shadow-orange-400/40"
          />
        </div>

        <section id="usage" className="rounded-3xl border border-gray-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl md:p-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">Inference usage</h2>
              <p className="mt-1 text-sm text-gray-500">
                Cloud inference is signed-in and metered. Your documents still stay on your Mac.
              </p>
            </div>
            {usage && (
              <div className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600">
                {formatDate(usage.period_start)} – {formatDate(usage.period_end)}
              </div>
            )}
          </div>

          {usageQuery.isLoading && <Spinner className="py-16" size="lg" />}

          {usageQuery.isError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
              <h3 className="font-semibold">{getErrorCopy(usageQuery.error).title}</h3>
              <p className="mt-1 text-sm">{getErrorCopy(usageQuery.error).message}</p>
            </div>
          )}

          {usage && !usageQuery.isLoading && !usageQuery.isError && (
            <div className="space-y-6">
              {hasNoUsage && (
                <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5 text-sky-800">
                  <h3 className="font-semibold">No cloud usage yet</h3>
                  <p className="mt-1 text-sm">
                    When you use optional FetchHero cloud inference from the Mac app, requests and tokens will appear here.
                  </p>
                </div>
              )}

              {quotaExceeded && (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
                  <h3 className="font-semibold">Monthly quota exceeded</h3>
                  <p className="mt-1 text-sm">
                    You have used your included cloud inference tokens for this period. Local models can still run on device.
                  </p>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {usageStats.map((stat) => (
                  <StatCard
                    key={stat.key}
                    label={stat.label}
                    value={usage[stat.key]}
                    accent={stat.accent}
                  />
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">Quota headroom</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {hasQuota
                          ? `${formatNumber(usage.remaining_tokens)} of ${formatNumber(usage.quota_tokens)} tokens remaining`
                          : 'Unlimited monthly token quota'}
                      </p>
                    </div>
                    <span className={`text-sm font-semibold ${quotaExceeded ? 'text-red-600' : 'text-orange-500'}`}>
                      {hasQuota ? `${quotaPercent}% used` : 'Unlimited'}
                    </span>
                  </div>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full transition-all ${quotaExceeded ? 'bg-red-500' : 'bg-gradient-to-r from-orange-400 to-amber-400'}`}
                      style={{ width: `${quotaPercent}%` }}
                    />
                  </div>
                  <div className="mt-4 grid gap-3 text-sm text-gray-600 sm:grid-cols-3">
                    <p><span className="font-medium text-gray-900">RPM limit:</span> {usage.requests_per_minute_limit < 0 ? 'Unlimited' : formatNumber(usage.requests_per_minute_limit)}</p>
                    <p><span className="font-medium text-gray-900">Estimated requests:</span> {formatNumber(usage.estimated_requests)}</p>
                    <p><span className="font-medium text-gray-900">Estimated tokens:</span> {formatNumber(usage.estimated_tokens)}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="font-semibold text-gray-900">Available relay models</h3>
                  {modelsQuery.isLoading && <Spinner className="py-8" />}
                  {modelsQuery.isError && <p className="mt-3 text-sm text-red-600">Model list is unavailable right now.</p>}
                  {modelsQuery.data && (
                    <div className="mt-4 space-y-3">
                      {modelsQuery.data.models.map((model) => (
                        <div key={model.id} className="rounded-xl bg-gray-50 p-3">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-gray-900">{model.display_name}</p>
                            {model.id === modelsQuery.data.default_model && (
                              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">Default</span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-gray-500">{model.capability_note}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <section id="profile" className="rounded-3xl border border-gray-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
            <h2 className="text-xl font-bold tracking-tight text-gray-900">Profile</h2>
            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="font-medium text-gray-500">Name</p>
                <p className="mt-1 text-gray-900">{user?.name || 'FetchHero user'}</p>
              </div>
              <div>
                <p className="font-medium text-gray-500">Email</p>
                <p className="mt-1 break-all text-gray-900">{user?.email || 'Not loaded'}</p>
              </div>
              <div>
                <p className="font-medium text-gray-500">Member since</p>
                <p className="mt-1 text-gray-900">{user?.createdAt ? formatDate(user.createdAt) : 'Not loaded'}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="mt-6 w-full rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50"
            >
              Sign out
            </button>
          </section>

          <section id="billing" className="rounded-3xl border border-gray-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
            <h2 className="text-xl font-bold tracking-tight text-gray-900">Billing</h2>
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-orange-50 via-amber-50 to-sky-50 p-5">
              <p className="text-sm font-semibold text-gray-900">Billing groundwork</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Payment management is not live yet. This portal is prepared for plan status, invoices, and usage-based cloud inference billing.
              </p>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Plan</dt>
                <dd className="font-medium text-gray-900">Early access</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Documents stored in cloud</dt>
                <dd className="font-medium text-emerald-600">0</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Billing status</dt>
                <dd className="font-medium text-gray-900">Coming soon</dd>
              </div>
            </dl>
          </section>

          <section id="download" className="rounded-3xl border border-gray-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
            <h2 className="text-xl font-bold tracking-tight text-gray-900">Get the Mac app</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              FetchHero for macOS discovers, OCRs, embeds, and searches documents locally.
            </p>
            <div className="mt-5 space-y-3">
              {['On-device Apple Vision OCR', 'Local vector search and document fetch', 'Optional Ollama or LM Studio models'].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-gray-600">
                  <span className="mt-0.5 text-emerald-500">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <MacDownloadLink
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-amber-400 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-orange-400/25 transition-all hover:scale-[1.02] hover:shadow-orange-400/40"
            />
            <p className="mt-2 text-center text-xs text-gray-400">{macDownloadDescription()}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
