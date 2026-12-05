import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { en } from './en';
import { ru } from './ru';
import { kk } from './kk';
export type Language = 'kk' | 'ru' | 'en';
export const translations = { en, ru, kk };
const LanguageContext = createContext({ language: 'en' as Language, t: en, setLanguage: (_language: Language) => {} });
const pages = ['/', '/education', '/projects', '/about', '/contact'];
export function LanguageProvider({ children }: { children: ReactNode }) {
 const [language, setLanguage] = useState<Language>('en');
 const pathname = useRouterState({ select: s => s.location.pathname });
 useEffect(() => { try { const saved = localStorage.getItem('portfolio-language'); if (saved === 'en' || saved === 'kk' || saved === 'ru') setLanguage(saved); } catch {} }, []);
 useEffect(() => { const t = translations[language]; document.documentElement.lang = language; document.title = t.meta[pages.indexOf(pathname)] ?? t.meta[0] ?? t.name; document.querySelector('meta[name="description"]')?.setAttribute('content', (t.pageDescriptions[pages.indexOf(pathname)] ?? t.description)); document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title); document.querySelector('meta[property="og:description"]')?.setAttribute('content',(t.pageDescriptions[pages.indexOf(pathname)] ?? t.description)); try { localStorage.setItem('portfolio-language', language); } catch {} }, [language, pathname]);
 return <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
export function pageHead(index: number) { return { meta: [{ title: en.meta[index] ?? en.name }, { name: 'description', content: en.pageDescriptions[index] ?? en.description }, { property: 'og:title', content: en.meta[index] ?? en.name }, { property:'og:description',content:en.pageDescriptions[index] ?? en.description }, {property:'og:type',content:'website'}, {name:'twitter:card',content:'summary_large_image'}] }; }
