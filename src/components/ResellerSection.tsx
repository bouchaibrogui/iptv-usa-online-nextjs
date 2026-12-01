'use client';

import { useState } from 'react';
import { TRIAL_LINK, resellerBuyLink } from '@/lib/site';
import { PlayMark } from '@/components/CtaPair';

const RESELLER = {
  Basic: [
    { credits: 12, months: '12 months', price: 20 },
    { credits: 120, months: '120 months', price: 200 },
    { credits: 240, months: '240 months', price: 400 },
  ],
  Premium: [
    { credits: 12, months: '12 months', price: 40 },
    { credits: 120, months: '120 months', price: 400 },
    { credits: 240, months: '240 months', price: 800 },
  ],
};

const PREMIUM_FEATURES = [
  'Full HD / 4K quality',
  '57,000+ channels',
  '185,000+ movies & 49,000+ series',
  'All sports & PPV',
  'Priority anti-freeze servers',
  'White-label system for sub-resellers',
  'Priority support',
];

export default function ResellerSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // credit prices; the inactive tier is CSS-hidden + aria-hidden.
  const packsGrid = (isPremium: boolean) => {
    const tier = isPremium ? 'Premium' : 'Basic';
    const packs = isPremium ? RESELLER.Premium : RESELLER.Basic;
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {packs.map((p, i) => (
          <article key={`${tier}-${p.credits}`} className="flex flex-col overflow-hidden rounded-3xl border-2 border-violet-100 bg-white shadow-sm">
            <div className={`flex items-center justify-between px-5 py-3 text-white ${isPremium ? 'bg-brand' : 'bg-navy-deep'}`}>
              <p className="text-xs font-black uppercase tracking-widest">{tier} reseller</p>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 font-display text-xs font-black">{i + 1}</span>
            </div>
            <div className="flex flex-1 flex-col p-6 text-center">
              <p className="font-display text-4xl font-black text-navy-deep">{p.credits} credits</p>
              <p className="mt-1 text-slate-600">= {p.months}</p>
              <p className="mt-3 font-display text-4xl font-black grad-text">{'$'}{p.price}</p>
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={resellerBuyLink(tier, p.credits, p.price)}
                  className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold"
                >
                  <PlayMark />
                  ORDER {p.credits} CREDITS
                </a>
                <a href={TRIAL_LINK} className="btn-trial flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold">
                  TRY FREE FOR 24 HOURS
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  };
  return (
    <>
      <div className="mb-8 flex items-center justify-center gap-2">
        <button onClick={() => setPremium(false)} className={`rounded-full px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${!premium ? 'bg-navy-deep text-white' : 'border-2 border-violet-200 text-slate-600'}`} aria-pressed={!premium}>Basic</button>
        <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-6 py-2.5 font-display text-sm font-black uppercase tracking-wider ${premium ? 'bg-brand text-white shadow' : 'border-2 border-violet-200 text-slate-600'}`} aria-pressed={premium}><PlayMark className="h-4 w-4" />Premium</button>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {packsGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {packsGrid(false)}
      </div>
      <p className="mt-4 text-center text-sm text-slate-500">Minimum order: 120 credits on either panel. 1 credit = 1 month = 1 device.</p>
      {premium && (
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-center text-2xl text-slate-900">Premium panel features</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {PREMIUM_FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2 rounded-2xl border border-violet-100 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                <PlayMark className="h-4 w-4 shrink-0 text-brand" />{f}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
