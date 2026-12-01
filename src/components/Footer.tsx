import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { PlayMark } from '@/components/CtaPair';

const ORDER_STEPS = [
  { n: '1', t: 'Pick a plan', d: 'Basic from $14.99 or Premium from $19.99 a month.' },
  { n: '2', t: 'Try it free', d: '24 hours, full access, no card details needed.' },
  { n: '3', t: 'Watch tonight', d: 'We activate you on WhatsApp and help you install.' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-violet-100">
      {/* Footer order-steps band + stacked Buy on top, Free Trial underneath. */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <div className="grid gap-4 text-center sm:grid-cols-3">
            {ORDER_STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/15 bg-white/5 px-4 py-5">
                <p className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-lg font-black text-navy-deep">{s.n}</p>
                <h2 className="mt-3 font-display text-base font-bold text-white">{s.t}</h2>
                <p className="mt-1 text-sm text-violet-200">{s.d}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-10 text-center font-display text-3xl font-black tracking-tight text-white">Try before you pay</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-violet-200">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-center text-xs text-violet-300">No card details needed for the trial &nbsp;•&nbsp; Cancel anytime</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-block rounded-2xl bg-white px-3 py-2">
            <Image src="/logo-iptv-usa-online.svg" alt="IPTV USA Online logo" width={380} height={56} className="h-10 w-auto" loading="lazy" />
          </span>
          <p className="mt-4 text-sm leading-relaxed text-violet-200">
            Order IPTV online in the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — NFL, NBA, UFC PPV and Champions League included.
          </p>
          <p className="mt-4 text-sm"><a href={`mailto:${EMAIL}`} className="font-bold text-accent hover:text-white">{EMAIL}</a></p>
          <p className="mt-1 text-sm text-violet-200">{WHATSAPP_DISPLAY}</p>
        </div>
        <nav aria-label="Order">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Order</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/install" className="hover:text-white">Install in 5 minutes</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-accent hover:text-white">Start your free 24-hour trial</a></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Guides">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Guides</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/about" className="hover:text-white">About IPTV USA Online</Link></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Legal</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><a href={waLink('hello iptv-usa-online.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-violet-300">
        © 2026 IPTV USA Online. All rights reserved. IPTV USA Online is an independent general IPTV guide website and is not affiliated with any IPTV provider brand, channel owner, or broadcaster. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
