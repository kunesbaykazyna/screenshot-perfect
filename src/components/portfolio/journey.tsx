import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/i18n';
import { Reveal } from './layout';

export function Journey() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  return <Reveal className="journey"><svg viewBox="0 0 1000 100" fill="none" aria-hidden="true"><motion.path d="M165 70 C290 -20 380 -20 500 70 S730 160 835 70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 6" initial={reduced?false:{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:2}}/>{[165,500,835].map(x=><circle key={x} cx={x} cy="70" r="7" fill="currentColor"/>)}</svg><div className="journey-labels">{t.countries.map((country,index)=><div key={country}><h3>{country}</h3><p>{t.countryNotes[index]}</p></div>)}</div></Reveal>;
}