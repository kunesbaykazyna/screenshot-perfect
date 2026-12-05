import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n';
import { photos } from '@/lib/portfolio';
import { Eyebrow, MountainDivider, PageHeading, Reveal } from './layout';
import { Bookshelf, GoldMedal, GraduationCap } from './illustrations';
import { MusicPlayer } from './music';

export function AboutPage() {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const gallery = [
    { src: photos.hiking, alt: t.alts.hiking },
    { src: photos.mountains, alt: t.alts.mountains },
    { src: photos.portrait, alt: t.alts.portrait },
    { src: photos.sunset, alt: t.alts.sunset },
  ];
  const selected = active === null ? null : gallery[active];
  const change = (direction: number) => setActive(current => current === null ? null : (current + direction + gallery.length) % gallery.length);
  useEffect(() => {
    if (active === null) return;
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      setActive(current => current === null ? null : (current + direction + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [active, gallery.length]);

  return <div className="page-main">
    <PageHeading label={t.aboutLabel} title={t.aboutTitle} intro={t.aboutIntro}/>
    <div className="wrap about-stories">
      <section className="story-row">
        <Reveal className="story-copy"><Eyebrow>{t.hobbies[0]}</Eyebrow><h2>{t.galleryTitle}</h2><p>{t.hobbyText[0]}</p><p>{t.galleryText}</p></Reveal>
        <Reveal className="hiking-collage" delay={.1}>{gallery.map((image,index) => <Button key={image.src} variant="ghost" aria-label={image.alt} onClick={() => setActive(index)}><img src={image.src} alt={image.alt} loading="lazy"/><ZoomIn className="gallery-icon" size={35}/></Button>)}</Reveal>
      </section>
      <section className="story-row story-reverse">
        <Reveal className="story-copy"><Eyebrow>{t.hobbies[3]}</Eyebrow><h2>{t.chinaTitle}</h2><p>{t.chinaText}</p></Reveal>
        <Reveal className="story-visual china-portrait" delay={.1}><img src={photos.china} alt={t.alts.china} loading="lazy"/></Reveal>
      </section>
      <section className="story-row">
        <Reveal className="story-copy"><Eyebrow>{t.hobbies[1]}</Eyebrow><h2>{t.hobbies[1]}</h2><p>{t.readingText}</p></Reveal>
        <Reveal className="story-visual" delay={.1}><Bookshelf/></Reveal>
      </section>
      <section className="story-row story-reverse music-story">
        <Reveal className="story-copy"><Eyebrow>{t.hobbies[2]}</Eyebrow><h2>{t.hobbies[2]}</h2><p>{t.musicText}</p></Reveal>
        <Reveal className="story-visual" delay={.1}><MusicPlayer/></Reveal>
      </section>
      <section className="section achievements-section">
        <Reveal><Eyebrow>{t.achievementLabel}</Eyebrow><h2>{t.achievementTitle}</h2></Reveal>
        {t.achievements.map((item,index) => <div className={`story-row achievement-row ${index % 2 === 1 ? 'story-reverse' : ''}`} key={item.title}>
          <Reveal className="story-copy"><h3>{item.title}</h3><p className="achievement-detail">{item.detail}</p></Reveal>
          <Reveal className={`story-visual ${index === 0 ? 'judo-frame' : index === 1 ? 'abai-frame' : ''}`} delay={.1}>
            {index === 0 ? <img src={photos.judo} alt={t.visualAlts.judo} loading="lazy"/> : index === 1 ? <img src={photos.abai} alt={t.visualAlts.abai} loading="lazy"/> : index === 2 ? <GoldMedal/> : <GraduationCap/>}
          </Reveal>
        </div>)}
      </section>
    </div>
    <MountainDivider/>
    <Dialog.Root open={active !== null} onOpenChange={open => { if (!open) setActive(null); }}><Dialog.Portal>
      <Dialog.Overlay className="lightbox-overlay"/>
      <Dialog.Content className="lightbox-content" aria-describedby={undefined}>
        <Dialog.Title className="sr-only">{t.galleryTitle}</Dialog.Title>
        <AnimatePresence mode="wait">{selected && <motion.img key={selected.src} initial={reduced ? false : {opacity:0}} animate={{opacity:1}} exit={reduced ? {} : {opacity:0}} src={selected.src} alt={selected.alt}/>}</AnimatePresence>
        <Button variant="secondary" size="icon" className="lightbox-close" aria-label={t.close} onClick={() => setActive(null)}><X/></Button>
        <Button variant="secondary" size="icon" className="lightbox-prev" aria-label={t.previous} onClick={() => change(-1)}><ChevronLeft/></Button>
        <Button variant="secondary" size="icon" className="lightbox-next" aria-label={t.next} onClick={() => change(1)}><ChevronRight/></Button>
        <p className="lightbox-caption">{selected?.alt}</p>
      </Dialog.Content>
    </Dialog.Portal></Dialog.Root>
  </div>;
}
