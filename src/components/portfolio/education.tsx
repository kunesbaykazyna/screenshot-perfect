import { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { Award, GraduationCap, School } from 'lucide-react';
import { useLanguage } from '@/i18n';
import { photos } from '@/lib/portfolio';
import { Marquee, PageHeading, Reveal } from './layout';
export function EducationPage(){const {t}=useLanguage();const ref=useRef<HTMLDivElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:['start 80%','end 80%']});const reduced=useReducedMotion();const icons=[School,Award,GraduationCap];return <div className="page-main"><PageHeading label={t.educationLabel} title={t.educationTitle} intro={t.educationIntro}/><div className="wrap"><div className="timeline" ref={ref}><motion.div className="timeline-line" style={{scaleY:reduced?1:scrollYProgress}}/>{t.timeline.map((item,index)=>{const Icon=icons[index]??School;return <Reveal className="timeline-item" key={item.title}><span className="timeline-node"><Icon size={18}/></span><div><span className="timeline-date">{item.date}</span><h2>{item.title}</h2><p>{item.text}</p><span className="timeline-detail">{item.detail}</span></div>{index===1&&<img src={photos.graduation} alt={t.alts.graduation} loading="lazy"/>}</Reveal>})}</div></div><Marquee/></div>}
