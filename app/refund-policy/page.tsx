import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import { TRIAL_LINK, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description:
    'Refund policy for IPTV USA Online: a refund if the service does not work and support cannot fix it. Read when refunds apply and how to request one on WhatsApp.',
  alternates: { canonical: 'https://iptv-usa-online.com/refund-policy', languages: { en: 'https://iptv-usa-online.com/refund-policy' } },
};

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Refund Policy', '/refund-policy')} />
      <h1 className="font-display text-4xl font-black tracking-tight text-navy-deep">Refund Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        We want you to be happy with IPTV USA Online. That is why every subscription starts with a free 24-hour trial — so you can test the service on your own TV and your own internet before you pay anything. If the trial works well for you, the paid plan should too.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">When you can get a refund</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        If the service does not work and our support team cannot fix it, you can ask for a refund. Message us as soon as you notice the problem, with your order details and a description of what is wrong, so we can try to fix it first. If it cannot be fixed, we process your refund to the original payment method.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">When a refund does not apply</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li>Problems caused by apps that are not ours — for example TiviMate or IBO Player issues on the app side.</li>
        <li>Problems caused by your own internet connection or device.</li>
        <li>Reseller credits already used. Used credits are replaced, not refunded.</li>
        <li>Requests made long after the purchase, once the plan has already been used.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">How to request a refund</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Send us a message on WhatsApp at +212 604 034 330 with your order details and a description of the problem. Our support team tries to fix it first — most problems are solved quickly. If it cannot be fixed, we process your refund as described above.
      </p>
      <a href={waLink('hello iptv-usa-online.com, I want to ask about a refund.')} className="grad-btn mt-8 inline-block rounded-full px-6 py-3 font-bold">MESSAGE SUPPORT ON WHATSAPP</a>
      <p className="mt-6 text-sm text-slate-500">Still unsure? <a href={TRIAL_LINK} className="font-bold text-brand-dark">Start a free 24-hour trial</a> instead — no card details needed.</p>
    </article>
  );
}
