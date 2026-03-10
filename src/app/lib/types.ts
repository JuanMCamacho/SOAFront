export interface Country {
  name: string;
  capital: string;
  population: number;
  currency: string;
  currencyName: string;
  flag: string;
  language: string;
}

export interface CountryImages {
  images: string[];
}

export interface CurrencyRate {
  from: string;
  to: string;
  rate: number;
}

export interface User {
  id: number;
  name: string;
  countryCode: string;
  currency: string;
  createdAt: string;
}

export interface SearchHistoryItem {
  id: number;
  userId: number;
  countrySearched: string;
  date: string;
}

export interface IpGeoInfo {
  country_code: string;
  currency: string;
  country_name: string;
}
