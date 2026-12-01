'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, planBuyLink } from '@/lib/site';
import { PlayMark } from '@/components/CtaPair';

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge, step }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string; step: number;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  const popular = badge === 'MOST POPULAR';
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-sm ${popular ? 'border-brand ring-4 ring-violet-100' : 'border-violet-100'}`}>
      <div className="flex items-center justify-between gap-2 border-b border-violet-100 bg-violet-50 px-5 py-3">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-violet-900">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand font-display text-xs text-white">{step}</span>
          {tier} — {name}
        </p>
        {badge && (
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-black ${popular ? 'bg-accent text-navy-deep' : 'bg-white text-brand-dark ring-1 ring-violet-200'}`}>
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {perMonth && <p className="text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
        <p className="mt-2 flex items-start text-navy-deep">
          <span className="mt-2 text-lg font-bold">{'$'}</span>
          <span className="font-display text-5xl font-black leading-none">{whole}</span>
          <span className="mt-2 text-lg font-bold">.{cents}</span>
        </p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {name.includes('devices') ? name : `${name} plan`} · one-time payment
        </p>
        <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">
          {features.map((f) => (
            <li key={f} className="flex gap-2">
              <PlayMark className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        {/* Order-form CTA: plan-specific Buy on top, free trial directly underneath. */}
        <div className="mt-6 flex flex-col gap-2.5">
          <a href={planBuyLink(tier, name, price)} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            <PlayMark />
            BUY {tier.toUpperCase()} — {'$'}{price.toFixed(2)}
          </a>
          <a href={TRIAL_LINK} className="btn-trial flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            TRY FREE FOR 24 HOURS
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">
          Trial: full Premium access, no card needed. Pay only if convinced.
        </p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden.
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p, i) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} step={i + 2} />
        ))}
        <div className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-violet-300 bg-violet-50/60 p-6">
          <p className="font-display text-lg font-black text-navy-deep">Not sure yet?</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Start with the free 24-hour trial instead of a plan. Test your channels in the evening, watch a 4K movie, and only then pick the plan that fits.
          </p>
          <a href={TRIAL_LINK} className="btn-trial mt-4 flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            START FREE 24H TRIAL
          </a>
          <p className="mt-3 text-center text-xs text-slate-500">No card details needed.</p>
        </div>
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      {/* Step 1 of the order form: pick Basic or Premium */}
      <div className="mb-8">
        <p className="text-center text-xs font-black uppercase tracking-[0.25em] text-brand-dark">Step 1 — Choose your plan type</p>
        <div className="mt-4 flex justify-center">
          <div className="inline-flex rounded-full border-2 border-violet-200 bg-violet-50 p-1.5" role="group" aria-label="Choose plan type">
            <button onClick={() => setPremium(false)} className={`flex items-center gap-2 rounded-full px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${!premium ? 'bg-navy-deep text-white' : 'text-slate-600'}`} aria-pressed={!premium}>
              <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${!premium ? 'border-white bg-accent' : 'border-violet-300 bg-white'}`} aria-hidden="true" />
              Basic
            </button>
            <button onClick={() => setPremium(true)} className={`flex items-center gap-2 rounded-full px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${premium ? 'bg-brand text-white shadow' : 'text-slate-600'}`} aria-pressed={premium}>
              <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${premium ? 'border-white bg-accent' : 'border-violet-300 bg-white'}`} aria-hidden="true" />
              Premium
            </button>
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-slate-500">Step 2 — pick a length below. Every Buy button opens WhatsApp with that exact plan.</p>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
