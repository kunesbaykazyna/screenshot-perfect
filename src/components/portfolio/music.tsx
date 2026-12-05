import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SPOTIFY_PLAYLIST_EMBED_URL } from '@/config';
import { useLanguage } from '@/i18n';
import { adjacentArtistIndex, spotifySearchUrl } from '@/lib/music';

export function MusicPlayer() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const artist = t.musicArtists[index] ?? t.musicArtists[0] ?? '';
  const initials = artist.split(/\s+/).map(word => word[0] ?? '').join('').slice(0, 3).toUpperCase();
  return <div className="music-block">
    <div className="music-player">
      <div className="music-now">
        <div className="vinyl" aria-hidden="true"><div className="vinyl-label"><span>{initials}</span></div></div>
        <div className="music-selection"><p className="music-eyebrow">{t.favoriteArtist}</p>
          <div className="artist-name" aria-live="polite" aria-atomic="true"><AnimatePresence mode="wait"><motion.h3 key={artist} initial={reduced ? false : {opacity:0,y:5}} animate={{opacity:1,y:0}} exit={reduced ? {} : {opacity:0,y:-5}} transition={{duration:.18}}>{artist}</motion.h3></AnimatePresence></div>
          <div className="music-tools"><Button variant="outline" size="icon" aria-label={t.musicPrevious} title={t.musicPrevious} onClick={() => setIndex(i => adjacentArtistIndex(i,-1,t.musicArtists.length))}><ChevronLeft/></Button><div className="equalizer" aria-hidden="true">{[0,1,2,3,4].map(bar=><i key={bar}/>)}</div><Button variant="outline" size="icon" aria-label={t.musicNext} title={t.musicNext} onClick={() => setIndex(i => adjacentArtistIndex(i,1,t.musicArtists.length))}><ChevronRight/></Button></div>
        </div>
      </div>
      <ul className="artist-list" aria-label={t.artistList}>{t.musicArtists.map((name,i)=><li key={name}><Button variant="ghost" aria-pressed={i===index} onClick={()=>setIndex(i)}><span className="artist-dot" aria-hidden="true"/>{name}</Button></li>)}</ul>
      <Button asChild className="spotify-link"><a href={spotifySearchUrl(artist)} target="_blank" rel="noopener noreferrer">{t.listenSpotify}<ArrowUpRight/></a></Button>
    </div>
    {SPOTIFY_PLAYLIST_EMBED_URL.trim() && <iframe className="spotify-embed" src={SPOTIFY_PLAYLIST_EMBED_URL} title={t.spotifyTitle} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowFullScreen/>}
  </div>;
}