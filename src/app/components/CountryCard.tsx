import type { Country } from '../lib/types';

interface CountryCardProps {
  country: Country;
}

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <div
      className="rounded-2xl overflow-hidden border fade-in-up"
      style={{
        backgroundColor: 'var(--hex-card)',
        borderColor: 'var(--hex-border)',
      }}
    >
      {/* Flag banner */}
      <div className="relative h-44 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={country.flag}
          alt={`${country.name} flag`}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, var(--hex-card) 0%, rgba(19,23,38,0.4) 55%, transparent 100%)',
          }}
        />
        <h2
          className="absolute bottom-4 left-5 text-3xl font-bold tracking-tight"
          style={{ color: 'var(--hex-cream)' }}
        >
          {country.name}
        </h2>
      </div>

      {/* Stats */}
      <div className="p-5 space-y-1">
        {[
          { icon: '🏛', label: 'Capital',    value: country.capital },
          { icon: '👥', label: 'Population', value: country.population.toLocaleString() },
          { icon: '💰', label: 'Currency',   value: `${country.currency} — ${country.currencyName}` },
          { icon: '🗣', label: 'Language',   value: country.language },
        ].map(({ icon, label, value }) => (
          <div
            key={label}
            className="flex items-center justify-between py-2.5 border-b last:border-0"
            style={{ borderColor: 'var(--hex-border)' }}
          >
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-base w-5 text-center">{icon}</span>
              <span className="text-sm" style={{ color: 'var(--hex-muted)' }}>
                {label}
              </span>
            </div>
            <span
              className="text-sm font-medium text-right ml-3"
              style={{ color: 'var(--hex-cream)', maxWidth: '55%' }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
