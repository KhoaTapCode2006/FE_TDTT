'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'vi' | 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ja';

interface LanguageConfig {
  code: Language;
  name: string;
  flag: string;
}

export const languages: LanguageConfig[] = [
  { code: 'vi', name: 'Tieng Viet', flag: '🇻🇳' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Espanol', flag: '🇪🇸' },
  { code: 'fr', name: 'Francais', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '简体中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  vi: {
    'nav.hotels': 'Khach san',
    'nav.deals': 'Uu dai',
    'nav.destinations': 'Diem den',
    'nav.support': 'Ho tro',
    'auth.login': 'Dang nhap',
    'auth.register': 'Dang ky',
    'auth.myBookings': 'Dat phong cua toi',
    'search.location': 'Dia diem',
    'search.checkIn': 'Nhan phong',
    'search.checkOut': 'Tra phong',
    'search.guests': 'So khach',
    'search.budget': 'Ngan sach',
    'search.search': 'Tim kiem',
    'search.placeholder': 'Ban muon di dau?',
    'search.selectDate': 'Chon ngay',
  },
  en: {
    'nav.hotels': 'Hotels',
    'nav.deals': 'Deals',
    'nav.destinations': 'Destinations',
    'nav.support': 'Support',
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.myBookings': 'My Bookings',
    'search.location': 'Location',
    'search.checkIn': 'Check-in',
    'search.checkOut': 'Check-out',
    'search.guests': 'Guests',
    'search.budget': 'Budget',
    'search.search': 'Search',
    'search.placeholder': 'Where do you want to go?',
    'search.selectDate': 'Select date',
  },
  es: {
    'nav.hotels': 'Hoteles',
    'nav.deals': 'Ofertas',
    'nav.destinations': 'Destinos',
    'nav.support': 'Soporte',
    'auth.login': 'Iniciar sesion',
    'auth.register': 'Registrarse',
    'auth.myBookings': 'Mis reservas',
    'search.location': 'Ubicacion',
    'search.checkIn': 'Entrada',
    'search.checkOut': 'Salida',
    'search.guests': 'Huespedes',
    'search.budget': 'Presupuesto',
    'search.search': 'Buscar',
    'search.placeholder': 'Adonde quieres ir?',
    'search.selectDate': 'Seleccionar fecha',
  },
  fr: {
    'nav.hotels': 'Hotels',
    'nav.deals': 'Offres',
    'nav.destinations': 'Destinations',
    'nav.support': 'Support',
    'auth.login': 'Connexion',
    'auth.register': 'Inscription',
    'auth.myBookings': 'Mes reservations',
    'search.location': 'Lieu',
    'search.checkIn': 'Arrivee',
    'search.checkOut': 'Depart',
    'search.guests': 'Voyageurs',
    'search.budget': 'Budget',
    'search.search': 'Rechercher',
    'search.placeholder': 'Ou voulez-vous aller?',
    'search.selectDate': 'Choisir une date',
  },
  de: {
    'nav.hotels': 'Hotels',
    'nav.deals': 'Angebote',
    'nav.destinations': 'Reiseziele',
    'nav.support': 'Hilfe',
    'auth.login': 'Anmelden',
    'auth.register': 'Registrieren',
    'auth.myBookings': 'Meine Buchungen',
    'search.location': 'Ort',
    'search.checkIn': 'Anreise',
    'search.checkOut': 'Abreise',
    'search.guests': 'Gaste',
    'search.budget': 'Budget',
    'search.search': 'Suchen',
    'search.placeholder': 'Wohin mochten Sie?',
    'search.selectDate': 'Datum wahlen',
  },
  zh: {
    'nav.hotels': '酒店',
    'nav.deals': '优惠',
    'nav.destinations': '目的地',
    'nav.support': '支持',
    'auth.login': '登录',
    'auth.register': '注册',
    'auth.myBookings': '我的预订',
    'search.location': '地点',
    'search.checkIn': '入住',
    'search.checkOut': '退房',
    'search.guests': '人数',
    'search.budget': '预算',
    'search.search': '搜索',
    'search.placeholder': '你想去哪里？',
    'search.selectDate': '选择日期',
  },
  ja: {
    'nav.hotels': 'ホテル',
    'nav.deals': 'お得情報',
    'nav.destinations': '目的地',
    'nav.support': 'サポート',
    'auth.login': 'ログイン',
    'auth.register': '登録',
    'auth.myBookings': '予約履歴',
    'search.location': '場所',
    'search.checkIn': 'チェックイン',
    'search.checkOut': 'チェックアウト',
    'search.guests': 'ゲスト',
    'search.budget': '予算',
    'search.search': '検索',
    'search.placeholder': 'どこに行きたいですか？',
    'search.selectDate': '日付を選択',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('vi');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
