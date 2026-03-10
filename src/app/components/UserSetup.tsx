'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { createUser, detectUserLocation } from '../lib/api';
import type { User, IpGeoInfo } from '../lib/types';

interface UserSetupProps {
  onUserReady: (user: User, currency: string) => void;
  onSkip: (currency: string) => void;
}

export default function UserSetup({ onUserReady, onSkip }: UserSetupProps) {
  const [name, setName] = useState('');
  const [geoInfo, setGeoInfo] = useState<IpGeoInfo | null>(null);
  const [detecting, setDetecting] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    detectUserLocation()
      .then((info) => setGeoInfo(info))
      .catch(() =>
        setGeoInfo({ country_code: 'US', currency: 'USD', country_name: 'United States' })
      )
      .finally(() => setDetecting(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName || !geoInfo) return;
    setCreating(true);
    setError(null);
    try {
      const user = await createUser(trimmedName, geoInfo.country_code, geoInfo.currency);
      localStorage.setItem('userId', String(user.id));
      localStorage.setItem('userCurrency', geoInfo.currency);
      localStorage.setItem('userName', user.name);
      onUserReady(user, geoInfo.currency);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not create profile. Try again.');
    } finally {
      setCreating(false);
    }
  };

  const handleSkip = () => {
    onSkip(geoInfo?.currency || 'USD');
  };

  return (
    <div
      className="rounded-2xl p-6 border mb-8 fade-in-up"
      style={{
        backgroundColor: 'var(--hex-card)',
        borderColor: 'var(--hex-border-active)',
        boxShadow: '0 0 48px var(--hex-gold-subtle)',
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="font-semibold text-lg" style={{ color: 'var(--hex-cream)' }}>
            Set up your profile
          </h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--hex-muted)' }}>
            Track your searches and personalise currency info
          </p>
        </div>
        <button
          onClick={handleSkip}
          className="text-xs px-3 py-1.5 rounded-lg border transition-colors mt-0.5 shrink-0"
          style={{
            color: 'var(--hex-muted)',
            borderColor: 'var(--hex-border)',
          }}
        >
          Skip for now
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name input */}
        <div>
          <label
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--hex-muted)' }}
          >
            Your name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Carlos López"
            className="hex-input w-full px-4 py-3 rounded-xl border transition-all"
            style={{
              backgroundColor: 'var(--hex-surface)',
              borderColor: 'var(--hex-border)',
              color: 'var(--hex-cream)',
            }}
          />
        </div>

        {/* Detected location */}
        <div>
          <label
            className="block text-xs font-medium mb-1.5"
            style={{ color: 'var(--hex-muted)' }}
          >
            Your location (auto-detected)
          </label>
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl border"
            style={{
              backgroundColor: 'var(--hex-surface)',
              borderColor: 'var(--hex-border)',
            }}
          >
            {detecting ? (
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--hex-muted)' }}>
                <svg className="animate-spin w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Detecting location…
              </div>
            ) : geoInfo ? (
              <>
                <span className="text-lg shrink-0">📍</span>
                <div>
                  <div className="text-sm font-medium" style={{ color: 'var(--hex-cream)' }}>
                    {geoInfo.country_name}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--hex-muted)' }}>
                    {geoInfo.country_code} · {geoInfo.currency}
                  </div>
                </div>
              </>
            ) : (
              <span className="text-sm" style={{ color: 'var(--hex-muted)' }}>
                Could not detect location
              </span>
            )}
          </div>
        </div>

        {error && (
          <p className="text-sm" style={{ color: '#e07070' }}>
            ⚠ {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!name.trim() || detecting || creating}
          className="w-full py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ backgroundColor: 'var(--hex-gold)', color: 'var(--hex-bg)' }}
        >
          {creating ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Saving…
            </span>
          ) : (
            'Save Profile'
          )}
        </button>
      </form>
    </div>
  );
}
