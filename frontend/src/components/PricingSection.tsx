import { useState } from 'react';
import { BILLING_CATALOG } from '../config/billing';
import AppleIcon from './ui/AppleIcon';
import MacDownloadLink from './ui/MacDownloadLink';
import Reveal from './ui/Reveal';

function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex items-center gap-3 text-sm text-gray-600">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
        <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
      {children}
    </li>
  );
}

const downloadBase =
  'inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-gray-900 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500';
const downloadPrimary = `${downloadBase} bg-gradient-to-r from-orange-400 to-amber-400 shadow-xl shadow-orange-400/25 hover:shadow-orange-400/40`;
const downloadSecondary = `${downloadBase} border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50`;

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);
  const dollars = (cents: number, fractionDigits: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: BILLING_CATALOG.currency,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(cents / 100);
  const monthly = dollars(BILLING_CATALOG.monthlyCents, 2);
  const yearly = dollars(BILLING_CATALOG.annualCents, 2);
  const monthlyEquivalent = dollars(Math.round(BILLING_CATALOG.annualCents / 12), 0);
  const savings = Math.round((1 - BILLING_CATALOG.annualCents / (BILLING_CATALOG.monthlyCents * 12)) * 100);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-white py-20 md:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="pricing-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
            <span className="inline-block rounded-xl border border-orange-200 bg-gradient-to-r from-orange-100 via-amber-50 to-sky-50 px-3 py-0.5">
              <span className="bg-gradient-to-r from-orange-400 to-sky-500 bg-clip-text text-transparent">Generous free trial.</span>
            </span>
            <span className="mt-2 block">Then just {annual ? monthlyEquivalent : monthly} per month.</span>
          </h2>
          <div className="flex items-center gap-3">
            <span id="billing-label" className="text-sm text-gray-600">Yearly billing</span>
            <button
              type="button"
              role="switch"
              aria-checked={annual}
              aria-labelledby="billing-label"
              onClick={() => setAnnual((value) => !value)}
              className={`flex h-[26px] w-11 items-center rounded-full px-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${annual ? 'justify-end bg-gradient-to-r from-orange-400 to-amber-400' : 'justify-start bg-gray-200'}`}
            >
              <span className="h-[18px] w-[18px] rounded-full bg-white shadow-md" />
            </button>
            <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-900">
              Save {savings}%
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-0">
          <Reveal className="md:w-[calc(50%+14px)] md:shrink-0">
            <article className="flex min-h-[460px] flex-col gap-5 rounded-2xl border border-gray-200 bg-gradient-to-br from-sky-50 via-white to-white p-6 shadow-sm md:pr-[52px]">
              <header>
                <h3 className="text-lg font-semibold text-gray-900">Free Trial</h3>
                <p className="mt-1 text-sm text-gray-600">Try it all, no card needed</p>
              </header>
              <hr className="border-gray-200" />
              <p className="flex items-end gap-2">
                <span className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">$0</span>
                <span className="pb-1.5 text-sm text-gray-600">for {BILLING_CATALOG.trialDays} days</span>
              </p>
              <p className="rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900">Then upgrade in the Mac app</p>
              <hr className="border-gray-200" />
              <ul className="space-y-3">
                <CheckItem>Index and search every file</CheckItem>
                <CheckItem>Full access from day one</CheckItem>
                <CheckItem>No automatic charge</CheckItem>
              </ul>
              <div className="mt-auto pt-2">
                <MacDownloadLink className={downloadSecondary} icon={<AppleIcon />} />
              </div>
            </article>
          </Reveal>

          <Reveal delay={150} className="relative md:-ml-7 md:w-[calc(50%+14px)] md:shrink-0">
            <div className="rounded-2xl bg-gradient-to-br from-orange-300 via-amber-200 to-sky-200 p-0.5 shadow-[-10px_16px_40px_-10px_rgba(0,0,0,0.1),0_18px_44px_-22px_rgba(255,137,4,0.4)]">
              <article className="flex min-h-[488px] flex-col gap-5 rounded-[14px] bg-gradient-to-br from-orange-100 via-amber-50 to-sky-50 p-6">
                <header className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Pro</h3>
                    <p className="mt-1 text-sm text-gray-600">Everything, for about {monthlyEquivalent} a month</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-700">
                    Most popular
                  </span>
                </header>
                <hr className="border-orange-200/70" />
                <p className="flex items-end gap-2" aria-live="polite">
                  <span className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">{annual ? yearly : monthly}</span>
                  <span className="pb-1.5 text-sm text-gray-600">{annual ? 'per year' : 'per month'}</span>
                </p>
                <p className="rounded-xl border border-orange-200 bg-white px-3.5 py-2.5 text-sm text-gray-900">
                  {annual ? `About ${monthlyEquivalent} a month · Save ${savings}%` : `Save ${savings}% with yearly billing`}
                </p>
                <hr className="border-orange-200/70" />
                <ul className="space-y-3">
                  <CheckItem>{`Keep searching after day ${BILLING_CATALOG.trialDays}`}</CheckItem>
                  <CheckItem>Same features, yearly or monthly</CheckItem>
                  <CheckItem>Upgrade and manage in the Mac app</CheckItem>
                </ul>
                <div className="mt-auto pt-2">
                  <MacDownloadLink className={downloadPrimary} icon={<AppleIcon />} />
                </div>
              </article>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-center text-sm text-gray-600">All prices in USD. Subscriptions are purchased and managed in the Mac app.</p>
        </Reveal>
      </div>
    </section>
  );
}
