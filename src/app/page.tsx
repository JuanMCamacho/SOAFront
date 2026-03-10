'use client';

import { useState, useEffect } from 'react';
import type { Country, CurrencyRate, User, SearchHistoryItem } from './lib/types';
import {
  getCountry,
  getCountryImages,
  convertCurrency,
  getUserHistory,
  detectUserLocation,
} from './lib/api';
import SearchBar from './components/SearchBar';
import CountryCard from './components/CountryCard';
import ImageGallery from './components/ImageGallery';
import CurrencyWidget from './components/CurrencyWidget';
import UserSetup from './components/UserSetup';
import SearchHistory from './components/SearchHistory';

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [userCurrency, setUserCurrency] = useState('');
  const [setupDone, setSetupDone] = useState(false);

  const [country, setCountry] = useState<Country | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [currencyRate, setCurrencyRate] = useState<CurrencyRate | null>(null);
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  const [countryLoading, setCountryLoading] = useState(false);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── On mount: restore session or detect location currency ──
  useEffect(() => {
    const savedId       = localStorage.getItem('userId');
    const savedCurrency = localStorage.getItem('userCurrency');
    const savedName     = localStorage.getItem('userName');

    if (savedId && savedCurrency && savedName) {
      const id = parseInt(savedId, 10);
      setUser({ id, name: savedName, countryCode: '', currency: savedCurrency, createdAt: '' });
      setUserCurrency(savedCurrency);
      setSetupDone(true);
      getUserHistory(id).then(setHistory).catch(() => {});
    } else {
      detectUserLocation()
        .then((info) => setUserCurrency(info.currency))
        .catch(() => setUserCurrency('USD'));
    }
  }, []);

  // ── Search handler ──
  const handleSearch = async (query: string) => {
    setCountryLoading(true);
    setMediaLoading(false);
    setError(null);
    setCountry(null);
    setImages([]);
    setCurrencyRate(null);

    try {
      // Step 1 — country info
      const countryData = await getCountry(query);
      setCountry(countryData);
      setCountryLoading(false);
      setMediaLoading(true);

      // Step 2 — images + currency in parallel
      const shouldConvert =
        userCurrency &&
        userCurrency !== countryData.currency;

      const [imagesData, rateData] = await Promise.all([
        getCountryImages(query),
        shouldConvert
          ? convertCurrency(userCurrency, countryData.currency)
          : Promise.resolve(null),
      ]);

      setImages(imagesData.images);
      if (rateData) setCurrencyRate(rateData);

      // Step 3 — refresh history if user exists
      if (user) {
        getUserHistory(user.id).then(setHistory).catch(() => {});
      }
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Country not found. Please check the spelling and try again.'
      );
      setCountryLoading(false);
    } finally {
      setMediaLoading(false);
    }
  };

  const handleUserReady = (newUser: User, currency: string) => {
    setUser(newUser);
    setUserCurrency(currency);
    setSetupDone(true);
  };

  const handleSkip = (currency: string) => {
    setUserCurrency(currency);
    setSetupDone(true);
  };

  const isLoading = countryLoading || mediaLoading;

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--hex-bg)' }}>
      {/* Ambient top glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 90% 40% at 50% -10%, rgba(196,136,48,0.07) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-10">

        {/* ── Header ── */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              <span style={{ color: 'var(--hex-gold)' }}>◈ </span>
              <span style={{ color: 'var(--hex-cream)' }}>World Explorer</span>
            </h1>
            <p className="text-sm mt-0.5" style={{ color: 'var(--hex-muted)' }}>
              Discover countries — powered by SOA
            </p>
          </div>

          {user && (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium" style={{ color: 'var(--hex-cream)' }}>
                  {user.name}
                </div>
                <div className="text-xs" style={{ color: 'var(--hex-gold)' }}>
                  {userCurrency}
                </div>
              </div>
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                style={{ backgroundColor: 'var(--hex-indigo)', color: 'var(--hex-cream)' }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>
          )}
        </header>

        {/* Decorative rule */}
        <div
          className="h-px mb-8"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--hex-gold) 50%, transparent 100%)',
            opacity: 0.25,
          }}
        />

        {/* ── Profile Setup (hidden once done) ── */}
        {!setupDone && (
          <UserSetup onUserReady={handleUserReady} onSkip={handleSkip} />
        )}

        {/* ── Search Bar ── */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} loading={countryLoading} />
        </div>

        {/* ── Error ── */}
        {error && (
          <div
            className="rounded-xl px-5 py-4 mb-6 border text-sm fade-in-up flex items-start gap-2"
            style={{
              backgroundColor: 'rgba(220,50,50,0.08)',
              borderColor: 'rgba(220,50,50,0.3)',
              color: '#e07878',
            }}
          >
            <span>⚠</span>
            <span>{error}</span>
          </div>
        )}

        {/* ── Loading skeleton ── */}
        {countryLoading && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 animate-pulse">
            <div className="md:col-span-2 space-y-4">
              <div className="h-44 rounded-2xl" style={{ backgroundColor: 'var(--hex-card)' }} />
              <div className="h-32 rounded-2xl" style={{ backgroundColor: 'var(--hex-card)' }} />
            </div>
            <div className="md:col-span-3">
              <div className="h-4 rounded mb-4 w-1/3" style={{ backgroundColor: 'var(--hex-card)' }} />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-xl"
                    style={{ backgroundColor: 'var(--hex-card)', aspectRatio: '4/3' }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Results ── */}
        {country && !countryLoading && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Left: Country info + Currency */}
            <div className="md:col-span-2 space-y-4">
              <CountryCard country={country} />

              {currencyRate && <CurrencyWidget rate={currencyRate} />}

              {/* Same-currency notice */}
              {!currencyRate && !mediaLoading && userCurrency && country.currency === userCurrency && (
                <div
                  className="rounded-2xl px-5 py-4 border text-sm text-center fade-in-up"
                  style={{
                    backgroundColor: 'var(--hex-card)',
                    borderColor: 'var(--hex-border)',
                    color: 'var(--hex-muted)',
                    animationDelay: '0.15s',
                  }}
                >
                  <span style={{ color: 'var(--hex-sage)' }}>✓ </span>
                  Same currency as yours ({country.currency})
                </div>
              )}
            </div>

            {/* Right: Images */}
            <div className="md:col-span-3">
              {mediaLoading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 animate-pulse">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded-xl"
                      style={{ backgroundColor: 'var(--hex-card)', aspectRatio: '4/3' }}
                    />
                  ))}
                </div>
              ) : (
                <ImageGallery images={images} countryName={country.name} />
              )}
            </div>
          </div>
        )}

        {/* ── Empty state ── */}
        {!country && !isLoading && !error && (
          <div className="text-center py-24 fade-in-up">
            <div className="text-6xl mb-4 select-none">🌏</div>
            <h2 className="text-xl font-medium mb-2" style={{ color: 'var(--hex-cream-dim)' }}>
              Explore the world
            </h2>
            <p className="text-sm" style={{ color: 'var(--hex-muted)' }}>
              Search for any country to see details, a photo gallery, and live currency conversion
            </p>
            {/* Suggested searches */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {['Japan', 'France', 'Brazil', 'Mexico', 'South Korea', 'Egypt'].map((c) => (
                <button
                  key={c}
                  onClick={() => handleSearch(c)}
                  className="text-sm px-4 py-1.5 rounded-full border transition-colors"
                  style={{
                    borderColor: 'var(--hex-border-active)',
                    color: 'var(--hex-cream-dim)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--hex-gold)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--hex-gold)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--hex-border-active)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--hex-cream-dim)';
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Search History ── */}
        {setupDone && !isLoading && (
          <SearchHistory history={history} onSearch={handleSearch} />
        )}
      </div>
    </div>
  );
}
