import CtaPair, { PlayMark } from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card needed, no risk, no pressure: see it with your own eyes first, and pay only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="rounded-3xl border-2 border-violet-200 bg-violet-50 p-8 text-center sm:p-10">
        <PlayMark className="mx-auto h-9 w-9 text-brand" />
        <p className="mt-3 text-sm font-black uppercase tracking-[0.25em] text-brand-dark">Try before you pay</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-navy-deep">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-600">{text}</p>
        <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL — NO CARD NEEDED" className="mx-auto mt-6 max-w-sm" />
        <p className="mt-4 text-xs text-slate-500">
          No card details needed &nbsp;•&nbsp; Cancel anytime &nbsp;•&nbsp; See the refund policy before you order
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Prefer to look first? <a href="/plans" className="font-bold text-brand-dark">See all plans &amp; prices</a> — every plan includes the free trial.
        </p>
      </div>
    </section>
  );
}
