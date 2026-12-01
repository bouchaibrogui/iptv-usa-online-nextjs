'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { PlayMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex w-full flex-col gap-2 sm:w-56">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:text-sm">
        <PlayMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="btn-trial flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:text-sm"
      >
        FREE 24H TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-[0_2px_16px_rgba(30,27,75,0.08)] backdrop-blur">
      {/* Sticky banner — trial-only (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-navy-deep px-4 py-2.5 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <PlayMark className="h-4 w-4 text-accent" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold text-accent">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3">
        <Link href="/" className="flex items-center" aria-label="IPTV USA Online home">
          <Image src="/logo-iptv-usa-online.svg" alt="IPTV USA Online logo" width={380} height={56} className="h-10 w-auto" priority />
        </Link>
        <nav className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full bg-violet-50 p-1.5 lg:order-none lg:w-auto" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-bold ${
                pathname === n.href ? 'bg-brand text-white shadow' : 'text-violet-900 hover:bg-violet-100'
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <HeaderCtas />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-full border-2 border-violet-200 px-3 py-2 font-bold text-violet-900 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-violet-100 bg-violet-50 px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2.5 font-display font-bold text-violet-900 hover:bg-violet-100">
              {n.label}
            </Link>
          ))}
          <div className="mt-3">
            <HeaderCtas onNavigate={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}
