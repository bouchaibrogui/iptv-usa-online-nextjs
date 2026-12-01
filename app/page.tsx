import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { PlayMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV USA Online | 57,000+ Channels in 4K',
  },
  description:
    'Order IPTV online in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://iptv-usa-online.com/', languages: { en: 'https://iptv-usa-online.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV USA Online Premium IPTV Plan',
  description: 'Premium IPTV plan with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-usa-online.com/hero-usa-online.jpg',
  brand: { '@type': 'Brand', name: 'IPTV USA Online' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const homeBreadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://iptv-usa-online.com/' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV USA Online',
  url: 'https://iptv-usa-online.com/',
  logo: 'https://iptv-usa-online.com/logo-iptv-usa-online.svg',
  description: 'Order IPTV online in the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@iptv-usa-online.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@iptv-usa-online.com',
    availableLanguage: ['English'],
  },
};

const ORDER_STEPS = [
  { n: '1', t: 'Choose a plan', d: 'Basic from $14.99 a month or Premium from $19.99 — pick the length that fits, from 1 month to 12 months.' },
  { n: '2', t: 'Try it free for 24 hours', d: 'Message us on WhatsApp. No card details, no forms — we activate full Premium access and you test it on your own TV.' },
  { n: '3', t: 'Watch tonight', d: 'We send your login details and help you install on Firestick, Smart TV, Android, Apple TV or any device you own.' },
];

const CHANNEL_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'Sports', channels: ['ESPN', 'ESPN2', 'NFL Network', 'NBA TV', 'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN'] },
  { title: 'Premium movies & series', channels: ['HBO', 'Showtime', 'Starz', 'Cinemax', 'Paramount+'] },
  { title: 'Broadcast networks', channels: ['ABC', 'NBC', 'CBS', 'FOX'] },
  { title: 'Entertainment', channels: ['TNT', 'TBS', 'AMC', 'FX'] },
];

const HONEST = [
  { t: '“Is this a scam?”', d: 'A fair question — and the reason the trial comes first. You pay nothing before you see the real service on your own TV. No card details, no charge while you test, and nothing renews on its own. If it does not work for you, you walk away and pay nothing.' },
  { t: '“Will the picture actually be good?”', d: 'That depends on your connection as much as on us, so do not take our word for it. During the trial, watch a live 4K channel at 8 pm, when your street is busiest, and watch a full half of a live game. One evening tells you more than any promise on a website.' },
  { t: '“What if it keeps buffering?”', d: 'Buffering usually comes from Wi-Fi, not the subscription — a TV two rooms from the router on 2.4 GHz struggles with any stream. The trial is the time to find out: test on your real setup, and message us on WhatsApp if a channel itself is the problem. We help you check it before you pay.' },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd, homeBreadcrumbJsonLd]} />
      {/* HERO — checkout-flow: steps card on the left, hero image on the right */}
      <section className="relative overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-12 lg:grid-cols-2 lg:items-center lg:pt-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-brand-dark">
              <PlayMark className="h-3.5 w-3.5" /> Order IPTV online — USA
            </p>
            <h1 className="mt-4 font-display text-4xl font-black leading-[1.05] tracking-tight text-navy-deep sm:text-5xl lg:text-6xl">
              IPTV USA Online: order online, <span className="grad-text">try it free first</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Ordering online takes minutes, and you do not pay before you have tested it: try everything free for 24 hours, no card details needed, and pay only when you are 100% convinced.
            </p>
            <div className="mt-6 rounded-3xl border-2 border-violet-100 bg-white p-5 shadow-sm">
              <ol className="space-y-3">
                {ORDER_STEPS.map((s) => (
                  <li key={s.n} className="flex gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-display text-base font-black text-white">{s.n}</span>
                    <div>
                      <p className="font-bold text-navy-deep">{s.t}</p>
                      <p className="text-sm text-slate-500">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mt-5" />
              <p className="mt-3 text-center text-xs text-slate-500">No card details needed for the trial &nbsp;•&nbsp; Cancel anytime</p>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="/hero-usa-online.jpg"
                alt="IPTV USA Online — 4K sports and movies at home"
                width={1600}
                height={900}
                className="kenburns aspect-video w-full object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-5 py-4 shadow-lg ring-1 ring-violet-100 sm:left-8">
              <p className="text-xs font-black uppercase tracking-wider text-slate-500">Premium — 12 months</p>
              <p className="mt-0.5 font-display text-3xl font-black text-navy-deep">{'$'}99.99 <span className="text-base font-bold text-slate-500">/ year</span></p>
              <p className="text-xs text-slate-500">about {'$'}8.33 a month · or try free for 24 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS — violet pills */}
      <section className="mx-auto max-w-7xl px-4 py-8" aria-label="Service statistics">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Live channels" />
          <Counter bare value={185000} suffix="+" label="Movies & series" />
          <Counter bare value={49000} suffix="+" label="Series in the library" />
          <Counter bare value={24} suffix="h" label="Free trial, full access" />
        </div>
      </section>

      {/* ORDER FORM PRICING */}
      <section className="bg-violet-50/60">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Your order form</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-navy-deep">Pick a plan, try it free, then pay</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Every Buy button opens WhatsApp with that exact plan — no checkout form, no account to create. Or start with the free trial and decide after.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* CHANNELS — chips row + groups */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Channels">
        <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">What you can watch</p>
        <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-navy-deep">Every channel that matters</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Local US networks, premium movie channels, every major sport and international channels — all in one subscription.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CHANNELS.map((c) => (
            <span key={c} className="rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-semibold text-brand-dark">{c}</span>
          ))}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CHANNEL_GROUPS.map((g) => (
            <div key={g.title} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-lg font-black tracking-wide text-navy-deep">
                <PlayMark className="h-5 w-5 text-brand" />{g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.channels.filter((c) => CHANNELS.includes(c)).map((c) => (
                  <li key={c} className="rounded-full bg-violet-50 px-3 py-1.5 text-sm font-bold text-navy-deep">{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* HONEST ANSWERS — scam / quality / buffering fears */}
      <section className="border-y border-violet-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Ordering online — honestly</p>
          <h2 className="mx-auto mt-2 max-w-3xl text-center font-display text-3xl font-black leading-tight tracking-tight text-navy-deep sm:text-4xl">Worried about ordering IPTV online? Read this first.</h2>
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {HONEST.map((h) => (
              <article key={h.t} className="card p-6">
                <h3 className="font-display text-lg font-black text-navy-deep">{h.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{h.d}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-10 max-w-sm">
            <CtaPair buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" />
          </div>
        </div>
      </section>

      {/* FAQ — single-column list with dividers */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-black tracking-tight text-navy-deep">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-violet-100 rounded-3xl border border-violet-100 bg-white px-6 shadow-sm">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="py-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="border-t border-violet-100 bg-violet-50/60">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-black uppercase tracking-[0.25em] text-brand-dark">IPTV online guides</p>
          <h2 className="mt-2 text-center font-display text-4xl font-black tracking-tight text-navy-deep">Latest guides</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on ordering IPTV online in the USA — streaming, payment, setup and troubleshooting.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display font-black uppercase tracking-wide text-brand-dark">See all guides →</Link></p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <PlayMark className="mx-auto h-9 w-9 text-brand" />
        <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-navy-deep">Ready to watch tonight?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Buy now and get activated in minutes — or test everything free for 24 hours first. No card details needed for the trial.</p>
        <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
