import type { Country, CountryImages, CurrencyRate, User, SearchHistoryItem, IpGeoInfo } from './types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data.message) {
        message = Array.isArray(data.message) ? data.message.join(', ') : data.message;
      }
    } catch {
      // keep default message
    }
    throw new Error(message);
  }
  return res.json() as Promise<T>;
}

export function getCountry(name: string): Promise<Country> {
  return apiFetch<Country>(`${BASE_URL}/countries/${encodeURIComponent(name)}`);
}

export function getCountryImages(name: string): Promise<CountryImages> {
  return apiFetch<CountryImages>(`${BASE_URL}/countries/${encodeURIComponent(name)}/images`);
}

export function convertCurrency(from: string, to: string): Promise<CurrencyRate> {
  return apiFetch<CurrencyRate>(`${BASE_URL}/currency/convert?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
}

export function createUser(name: string, countryCode: string, currency: string): Promise<User> {
  return apiFetch<User>(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, countryCode, currency }),
  });
}

export function getUserHistory(id: number): Promise<SearchHistoryItem[]> {
  return apiFetch<SearchHistoryItem[]>(`${BASE_URL}/users/${id}/history`);
}

export async function detectUserLocation(): Promise<IpGeoInfo> {
  const res = await fetch('https://ipapi.co/json/');
  if (!res.ok) throw new Error('Location detection failed');
  const data = await res.json();
  return {
    country_code: data.country_code || 'US',
    currency: data.currency || 'USD',
    country_name: data.country_name || 'Unknown',
  };
}
