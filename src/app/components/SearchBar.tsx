'use client';

import { useState, type FormEvent } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  loading: boolean;
}

export default function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a country... (e.g. Japan, France, Brazil)"
          disabled={loading}
          className="hex-input w-full px-6 py-5 pr-40 text-lg rounded-2xl border transition-all duration-200"
          style={{
            backgroundColor: 'var(--hex-card)',
            borderColor: query ? 'var(--hex-gold)' : 'var(--hex-border)',
            color: 'var(--hex-cream)',
          }}
        />
        <span
          className="absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none text-lg"
          style={{ color: query ? 'var(--hex-gold)' : 'var(--hex-muted)', display: query ? 'none' : 'none' }}
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
          style={{ backgroundColor: 'var(--hex-gold)', color: 'var(--hex-bg)' }}
        >
          {loading ? (
            <>
              <svg className="animate-spin w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Searching
            </>
          ) : (
            '✦ Explore'
          )}
        </button>
      </div>
    </form>
  );
}
