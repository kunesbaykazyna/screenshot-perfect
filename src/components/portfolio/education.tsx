import { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { Award, GraduationCap, School } from 'lucide-react';
import { useLanguage } from '@/i18n';
import { photos } from '@/lib/portfolio';
import { GoldMedal } from './illustrations';
import { Marquee, PageHeading, Reveal } from './layout';

export function EducationPage() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({target:ref,offset:['start 80%','end 80%']});
  const reduced = useReducedMotion();
  const icons = [School, Award, GraduationCap];
  return <div className="page-main"><PageHeading label={t.educationLabel} title={t.educationTitle} intro={t.educationIntro}/>
    <div className="wrap"><div className="education-timeline" ref={ref}>
      <motion.div className="education-line" style={{scaleY:reduced ? 1 : scrollYProgress}}/>
      {t.timeline.map((item,index) => {
        const Icon = icons[index] ?? School;
        return <section className={`story-row education-step ${index % 2 === 1 ? 'story-reverse' : ''}`} key={item.title}>
          <span className="education-node"><Icon size={18}/></span>
          <Reveal className="story-copy"><span className="timeline-date">{item.date}</span><h2>{item.title}</h2><p>{item.text}</p><span className="timeline-detail">{item.detail}</span></Reveal>
          <Reveal className="story-visual education-visual" delay={.1}>{index === 0 ? <img src={photos.graduation} alt={t.alts.graduation} loading="lazy"/> : index === 1 ? <GoldMedal/> : <img src={photos.kbtu} alt={t.visualAlts.kbtu} loading="lazy"/>}</Reveal>
        </section>;
      })}
    </div></div><Marquee/>
  </div>;
}
