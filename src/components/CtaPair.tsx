import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export function PlayMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

/** Alias kept for components that import the mark under its old name. */
export const BoltMark = PlayMark;

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath, same width. Used by every CTA group on the site (hero,
 * pricing, footer, article CTAs, install/reseller pages). The sticky
 * banner stays trial-only. buyHref lets pricing cards use a
 * plan-specific WhatsApp message; otherwise the generic Buy message.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  buyHref,
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  buyHref?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={buyHref ?? BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <PlayMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-white/50 text-white hover:border-white hover:bg-white/10'
            : 'btn-trial'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
