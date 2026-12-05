import { describe, expect, it } from 'vitest';
import { adjacentArtistIndex, spotifySearchUrl } from '@/lib/music';

describe('Spotify artist selection', () => {
  it('opens the selected artist search, encoding spaces', () => {
    expect(spotifySearchUrl('Twenty One Pilots')).toBe('https://open.spotify.com/search/Twenty%20One%20Pilots');
    expect(spotifySearchUrl('Lisa')).toBe('https://open.spotify.com/search/Lisa');
  });
  it('cycles backward from dudeontheguitar to Lisa across six artists', () => {
    expect(adjacentArtistIndex(0, -1, 6)).toBe(5);
  });
  it('cycles forward from Lisa to dudeontheguitar across six artists', () => {
    expect(adjacentArtistIndex(5, 1, 6)).toBe(0);
  });
});