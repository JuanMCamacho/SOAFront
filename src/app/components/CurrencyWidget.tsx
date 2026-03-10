import type { CurrencyRate } from '../lib/types';

interface CurrencyWidgetProps {
  rate: CurrencyRate;
}

export default function CurrencyWidget({ rate }: CurrencyWidgetProps) {
  return (
    <div
      className="rounded-2xl p-5 border fade-in-up"
      style={{
        backgroundColor: 'var(--hex-card)',
        borderColor: 'var(--hex-border)',
        animationDelay: '0.15s',
      }}
    >
      <h3
        className="text-xs font-semibold uppercase tracking-widest mb-4 flex items-center gap-2"
        style={{ color: 'var(--hex-gold)' }}
      >
        <span>✦</span> Currency Exchange
      </h3>

      <div className="flex items-stretch gap-3">
        {/* From */}
        <div
          className="flex-1 text-center rounded-xl p-4 border"
          style={{
            backgroundColor: 'var(--hex-surface)',
            borderColor: 'var(--hex-border)',
          }}
        >
          <div className="text-xs mb-1.5" style={{ color: 'var(--hex-muted)' }}>
            Your currency
          </div>
          <div className="text-2xl font-bold" style={{ color: 'var(--hex-cream)' }}>
            {rate.from}
          </div>
          <div className="text-sm mt-1" style={{ color: 'var(--hex-muted)' }}>
            1 unit
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center">
          <span className="text-xl" style={{ color: 'var(--hex-gold)' }}>→</span>
        </div>

        {/* To */}
        <div
          className="flex-1 text-center rounded-xl p-4 border"
          style={{
            backgroundColor: 'var(--hex-surface)',
            borderColor: 'var(--hex-gold)',
            boxShadow: '0 0 0 1px var(--hex-gold-glow)',
          }}
        >
          <div className="text-xs mb-1.5" style={{ color: 'var(--hex-muted)' }}>
            Country currency
          </div>
          <div className="text-2xl font-bold" style={{ color: 'var(--hex-gold)' }}>
            {rate.to}
          </div>
          <div className="text-sm font-semibold mt-1" style={{ color: 'var(--hex-gold-bright)' }}>
            {rate.rate.toFixed(4)}
          </div>
        </div>
      </div>

      <p className="text-center text-xs mt-4" style={{ color: 'var(--hex-muted)' }}>
        1 {rate.from} ={' '}
        <span style={{ color: 'var(--hex-gold-bright)' }}>
          {rate.rate.toFixed(4)} {rate.to}
        </span>
      </p>
    </div>
  );
}
