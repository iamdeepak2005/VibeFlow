export type ScreenId =
  | 'player'
  | 'home'
  | 'library'
  | 'playlists'
  | 'lyrics'
  | 'spotify-import'
  | 'offline';

export interface ScreenshotAsset {
  id: ScreenId;
  title: string;
  subtitle: string;
  description: string;
  /**
   * Drop an actual Android screenshot into `public/screenshots/<filename>.png`
   * and set `imageSrc: '/screenshots/<filename>.png'` to replace the mockup automatically.
   */
  imageSrc: string | null;
  replacePath: string;
  artworkVariant:
    | 'crimson'
    | 'chrome'
    | 'amber'
    | 'ocean'
    | 'neon'
    | 'solar'
    | 'emerald';
  trackTitle: string;
  trackArtist: string;
  albumTitle: string;
}

export const SCREENSHOT_ASSETS: ScreenshotAsset[] = [
  {
    id: 'player',
    title: 'Music Player',
    subtitle: 'Immersive Now Playing',
    description:
      'Full-bleed album artwork framed inside a dark, distraction-free player with precision scrubbing and quick lyrics access.',
    imageSrc: null,
    replacePath: 'public/screenshots/player.png',
    artworkVariant: 'crimson',
    trackTitle: 'Midnight Signal',
    trackArtist: 'Nova Pulse',
    albumTitle: 'Afterglow Sessions',
  },
  {
    id: 'home',
    title: 'Home Screen',
    subtitle: 'Instant Sound Discovery',
    description:
      'Jump straight back into your recent sessions, featured mixes, and pinned playlists with minimal chrome.',
    imageSrc: null,
    replacePath: 'public/screenshots/home.png',
    artworkVariant: 'solar',
    trackTitle: 'Golden Hour Static',
    trackArtist: 'Aiden Vale',
    albumTitle: 'Horizon Tape',
  },
  {
    id: 'library',
    title: 'Personal Library',
    subtitle: 'Tracks, Albums & Artists',
    description:
      'Browse and filter your entire collection across songs, albums, and artists in one unified dark interface.',
    imageSrc: null,
    replacePath: 'public/screenshots/library.png',
    artworkVariant: 'ocean',
    trackTitle: 'Deep Current',
    trackArtist: 'Kora Drift',
    albumTitle: 'Tidal Glass',
  },
  {
    id: 'playlists',
    title: 'Playlists',
    subtitle: 'Create & Manage',
    description:
      'Build custom playlists, arrange track flow, and launch full-screen mood mixes effortlessly.',
    imageSrc: null,
    replacePath: 'public/screenshots/playlists.png',
    artworkVariant: 'neon',
    trackTitle: 'Velocity Dreams',
    trackArtist: 'Kairo & Sol',
    albumTitle: 'Night Drive',
  },
  {
    id: 'lyrics',
    title: 'Synchronized Lyrics',
    subtitle: 'Powered by LRCLIB',
    description:
      'Automatic lyrics retrieval with smooth timestamp-synced lines whenever timed lyrics are available.',
    imageSrc: null,
    replacePath: 'public/screenshots/lyrics.png',
    artworkVariant: 'amber',
    trackTitle: 'Velvet Horizon',
    trackArtist: 'Sora Lune',
    albumTitle: 'Quiet Echoes',
  },
  {
    id: 'spotify-import',
    title: 'Spotify Import',
    subtitle: 'Account & Library Bridge',
    description:
      'Connect your Spotify account to bring your curated playlists and favorite library tracks into VIBE FLOW.',
    imageSrc: null,
    replacePath: 'public/screenshots/spotify-import.png',
    artworkVariant: 'emerald',
    trackTitle: 'Emerald Wave',
    trackArtist: 'Lumen Collective',
    albumTitle: 'Transfer Complete',
  },
  {
    id: 'offline',
    title: 'Offline Listening',
    subtitle: 'Provider-Dependent Cache',
    description:
      'Keep supported audio tracks ready for playback even when your connection drops.',
    imageSrc: null,
    replacePath: 'public/screenshots/offline.png',
    artworkVariant: 'chrome',
    trackTitle: 'Chrome Echoes',
    trackArtist: 'Mono Slate',
    albumTitle: 'Silver Static',
  },
];

export function getScreenshotById(id: ScreenId): ScreenshotAsset {
  return SCREENSHOT_ASSETS.find((s) => s.id === id) ?? SCREENSHOT_ASSETS[0];
}
