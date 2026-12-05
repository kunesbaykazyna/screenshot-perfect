import { useId } from 'react';
import { useLanguage } from '@/i18n';

export function GoldMedal() {
  const { t } = useLanguage();
  const id = useId();
  return <div className="illustration-stage medal-stage"><svg viewBox="0 0 320 320" role="img" aria-label={t.visualAlts.medal}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop className="gold-light"/><stop offset=".5" className="gold-mid"/><stop offset="1" className="gold-dark"/></linearGradient><clipPath id={`${id}-clip`}><circle cx="160" cy="193" r="76"/></clipPath></defs>
    <path className="medal-ribbon" d="M96 28h49l43 99-37 31zM176 28h49l-49 130-37-31z"/>
    <g className="medal-body"><circle cx="160" cy="193" r="76" fill={`url(#${id})`}/><circle cx="160" cy="193" r="62" className="medal-outline"/>
    <path className="medal-star" d="m160 151 12 25 28 4-20 20 5 28-25-13-25 13 5-28-20-20 28-4z"/>
    <g clipPath={`url(#${id}-clip)`}><path className="medal-shine" d="M65 105h25l145 190h-25z"/></g></g>
  </svg></div>;
}

export function Bookshelf() {
  const { t } = useLanguage();
  return <div className="illustration-stage bookshelf-stage"><svg viewBox="0 0 400 300" role="img" aria-label={t.visualAlts.books}>
    <path className="shelf-outline" d="M40 245h320M55 245v15m290-15v15"/>
    <g className="book book-one"><rect x="68" y="90" width="48" height="150" rx="3"/><path d="M77 109h30m-30 13h30m-30 98h30"/></g>
    <g className="book book-two"><rect x="123" y="64" width="53" height="176" rx="3"/><path d="M134 85h31m-31 12h31m-15 22v83"/></g>
    <g className="book book-three"><rect x="183" y="103" width="42" height="137" rx="3"/><path d="M194 122h20m-20 99h20"/></g>
    <g className="book book-four" transform="rotate(-12 286 240)"><rect x="249" y="78" width="52" height="162" rx="3"/><path d="M260 97h30m-30 13h30m-30 110h30"/></g>
  </svg></div>;
}

export function GraduationCap() {
  const { t } = useLanguage();
  return <div className="illustration-stage cap-stage"><svg viewBox="0 0 320 280" role="img" aria-label={t.visualAlts.cap}>
    <g className="cap-art"><path className="cap-top" d="m40 111 120-60 120 60-120 61z"/><path className="cap-base" d="M86 137v60q74 49 148 0v-60l-74 37z"/><path className="cap-tassel" d="m160 112 107 10v82m-8 16 8-16 8 16"/><circle cx="160" cy="112" r="5" className="cap-center"/></g>
  </svg></div>;
}