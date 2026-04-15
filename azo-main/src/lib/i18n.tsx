"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "bn";
type Country = "bd" | "global";

interface I18nContextType {
  language: Language;
  country: Country;
  setLanguage: (lang: Language) => void;
  setCountry: (country: Country) => void;
  t: (key: string) => string;
  formatPrice: (priceBase: number) => string;
  isClient: boolean;
}

const dictionaries = {
  en: {
    "nav.home": "Home",
    "nav.shop": "Shop",
    "nav.cart": "Cart",
    "nav.login": "Login",
    
    // Removing complex words
    "home.categories_title": "Shop By Category",
    "home.catalog_link": "View All Categories",
    "home.cat_buy": "Shop Now",
    "home.explore": "Explore",
    
    "shop.ecosystem": "Category",
    "shop.landing_hub": "Page",
    "shop.initialize": "Sub Categories",
    "shop.explore_node": "View Items",
    
    "common.active": "Active",
    "common.loading": "Loading...",
    "common.not_found": "Not Found",
  },
  bn: {
    "nav.home": "হোম",
    "nav.shop": "শপ",
    "nav.cart": "কার্ট",
    "nav.login": "লগইন",
    
    "home.categories_title": "ক্যাটাগরি অনুযায়ী কিনুন",
    "home.catalog_link": "সব ক্যাটাগরি দেখুন",
    "home.cat_buy": "এখনই কিনুন",
    "home.explore": "দেখুন",
    
    "shop.ecosystem": "ক্যাটাগরি",
    "shop.landing_hub": "পেজ",
    "shop.initialize": "সাব ক্যাটাগরি",
    "shop.explore_node": "পণ্য দেখুন",
    
    "common.active": "সক্রিয়",
    "common.loading": "লোড হচ্ছে...",
    "common.not_found": "পাওয়া যায়নি",
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [country, setCountryState] = useState<Country>("bd");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedLang = localStorage.getItem("app_lang") as Language;
    const savedCountry = localStorage.getItem("app_country") as Country;
    if (savedLang) setLanguageState(savedLang);
    if (savedCountry) setCountryState(savedCountry);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("app_lang", lang);
  };

  const setCountry = (c: Country) => {
    setCountryState(c);
    localStorage.setItem("app_country", c);
    
    if (c === "bd") {
        setLanguageState("bn");
        localStorage.setItem("app_lang", "bn");
    } else {
        setLanguageState("en");
        localStorage.setItem("app_lang", "en");
    }
  };

  const t = (key: string) => {
    const dict = dictionaries[language] as Record<string, string>;
    return dict[key] || key;
  };

  const formatPrice = (priceBase: number) => {
    if (!isClient) return ""; 
    
    const isBd = country === "bd";
    if (isBd) {
      return `৳${priceBase}`;
    } else {
      const usdPrice = (priceBase / 120).toFixed(2);
      return `$${usdPrice}`;
    }
  };

  return (
    <I18nContext.Provider value={{ language, country, setLanguage, setCountry, t, formatPrice, isClient }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
