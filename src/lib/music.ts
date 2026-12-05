export function spotifySearchUrl(artist: string) {
  return `https://open.spotify.com/search/${encodeURIComponent(artist)}`;
}

export function adjacentArtistIndex(current: number, direction: -1 | 1, count: number) {
  return count > 0 ? (current + direction + count) % count : 0;
}