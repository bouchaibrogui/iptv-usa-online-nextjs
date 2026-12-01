'use client';

import { useState } from 'react';
import { DEVICES, waLink } from '@/lib/site';
import CtaPair, { PlayMark } from '@/components/CtaPair';

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose your device">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selected.id === d.id}
            onClick={() => setSelected(d)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${selected.id === d.id ? 'bg-brand text-white shadow' : 'border-2 border-violet-200 text-slate-600 hover:border-brand/50'}`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <section className="overflow-hidden rounded-3xl border-2 border-violet-100 bg-white shadow-sm" aria-label="Step-by-step guide">
          <div className="bg-navy-deep px-6 py-5 text-white">
            <p className="text-xs font-black uppercase tracking-widest text-accent">Recommended app: {selected.app}</p>
            <h2 className="mt-1 font-display text-2xl font-black tracking-tight">{selected.name}</h2>
            <p className="mt-1 text-sm text-violet-200">{selected.note}</p>
          </div>
          <div className="p-6">
            <ol className="space-y-3">
              {selected.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-display text-base font-black text-white">{i + 1}</span>
                  <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
            <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START 24H FREE TRIAL — NO CARD NEEDED" className="mx-auto mt-6 max-w-sm" />
            <p className="mt-4 text-center text-sm text-slate-500">
              Need free help installing?{' '}
              <a href={waLink(`hello iptv-usa-online.com, I need free help installing IPTV on my ${selected.name}.`)} className="font-bold text-brand-dark">
                Message us on WhatsApp →
              </a>
            </p>
          </div>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-center font-display text-3xl font-black tracking-tight text-navy-deep">Installation — easier than ever</h2>
        <div className="step-line mx-auto mt-4 max-w-xs" aria-hidden="true" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Free remote installation', 'Send your MAC address or device IP — we set everything up for you.'],
            ['Works on all devices', 'Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — all supported.'],
            ['Support on WhatsApp', 'Stuck on a step? Send a message and we answer on WhatsApp and walk you through it.'],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
              <p className="flex items-center gap-2 font-display text-lg font-black text-navy-deep">
                <PlayMark className="h-5 w-5 shrink-0 text-brand" />
                <span className="text-brand">0{i + 1}</span> {t}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
