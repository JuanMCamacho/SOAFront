'use client';

import type { SearchHistoryItem } from '../lib/types';

interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onSearch: (country: string) => void;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function SearchHistory({ history, onSearch }: SearchHistoryProps) {
  if (!history.length) return null;

  return (
    <section className="mt-10 pt-8 fade-in-up" style={{ borderTop: '1px solid var(--hex-border)' }}>
      <h3
        className="text-xs font-semibold uppercase tracking-widest mb-4 flex items-center gap-3"
        style={{ color: 'var(--hex-muted)' }}
      >
        <span style={{ color: 'var(--hex-gold)', fontSize: '0.9em' }}>◈</span>
        Recent Searches
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSearch(item.countrySearched)}
            className="text-left px-4 py-3 rounded-xl border transition-all group"
            style={{
              backgroundColor: 'var(--hex-card)',
              borderColor: 'var(--hex-border)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--hex-border-active)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--hex-border)';
            }}
          >
            <div className="text-sm font-medium truncate" style={{ color: 'var(--hex-cream)' }}>
              {item.countrySearched}
            </div>
            <div className="text-xs mt-0.5 truncate" style={{ color: 'var(--hex-muted)' }}>
              {formatDate(item.date)}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
