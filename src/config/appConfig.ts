export type FeatureVerificationStatus = 'intended_pending_audit' | 'verified';

export interface AppFeatureItem {
  id: string;
  eyebrow: string;
  title: string;
  headline: string;
  description: string;
  highlights: string[];
  verificationStatus: FeatureVerificationStatus;
  verificationNote: string;
  screenId: 'player' | 'library' | 'playlists' | 'spotify-import' | 'lyrics' | 'offline';
  accentColor: string;
  layoutVariant: 'right-phone' | 'left-phone' | 'dual-angled' | 'split-glow' | 'lyrics-focus' | 'minimal-card';
}

export interface LaunchPlaceholderItem {
  key: string;
  label: string;
  location: string;
  currentValue: string;
  actionRequired: string;
}

export const APP_CONFIG = {
  brandName: 'VIBE FLOW',
  tagline: 'Experience music without boundaries.',
  publisherName: 'VIBE FLOW',
  /** Live Netlify site domain used by AppUpdateManager & SEO metadata */
  productionDomain: 'https://vibeeflow.netlify.app',
  /** Android Gradle configuration (Phase 1 baseline) */
  androidPackageId: 'com.vibeflow.music',
  /** AndroidManifest.xml deep-link scheme */
  deepLinkScheme: 'vibeflow',
  /** Update with your official support mailbox before launch */
  supportEmail: 'support@REPLACE_WITH_YOUR_DOMAIN',
  legalEffectiveDate: 'PENDING_EFFECTIVE_DATE',
  legalEntityNotice:
    'Replace with your legal entity / developer name and jurisdiction details before publishing.',
  versionManifestPath: '/app-version.json',
  githubReleasesTemplateUrl: 'https://github.com/REPLACE_ORG/vibe-flow-releases',
  navLinks: [
    { label: 'About', href: '/#about' },
    { label: 'Our Features', href: '/#features' },
    { label: 'Support', href: '/support' },
  ],
  rightNavLinks: [{ label: 'Version History', href: '/versions' }],
} as const;

/**
 * Feature Showcase Data — verified against VIBE FLOW Android v1.1.0 source files.
 */
export const APP_FEATURES: AppFeatureItem[] = [
  {
    id: 'music-playback',
    eyebrow: '01 · Playback & Display',
    title: 'Music Playback',
    headline: 'PURE AUDIO. 120 HZ FLUIDITY.',
    description:
      'Independent music and video playback running at your display’s maximum refresh rate (120 Hz / 144 Hz+), backed by automatic stream expiration recovery and decoder fallback.',
    highlights: [
      'Automatic 120 Hz / max panel refresh rate locking',
      'Mid-song stream recovery with automatic client alternation',
      'Automatic 360p H.264 decoder fallback when needed',
    ],
    verificationStatus: 'verified',
    verificationNote:
      'Verified in PlaybackManager.kt, ChunkedYouTubeDataSource.kt, YouTubeMediaSourceProvider.kt, and DisplayRefreshRateHelper.kt.',
    screenId: 'player',
    accentColor: '#EF4444',
    layoutVariant: 'right-phone',
  },
  {
    id: 'personal-library',
    eyebrow: '02 · Unified Library',
    title: 'Personal Music Library',
    headline: 'EVERY TRACK, INSTANTLY AT HAND.',
    description:
      'A redesigned Library hub featuring inline scrollable Playlists, Artists, horizontal My Likes with quick Play & Shuffle, Recently Added, Recently Played, and Downloaded Music.',
    highlights: [
      'Inline scrolling Playlists & Artists sections',
      'My Likes, Recently Added, Recently Played & Downloads',
      'Floating + Add action sheet for instant creation or import',
    ],
    verificationStatus: 'verified',
    verificationNote: 'Verified in LibraryScreen.kt.',
    screenId: 'library',
    accentColor: '#38BDF8',
    layoutVariant: 'left-phone',
  },
  {
    id: 'playlist-management',
    eyebrow: '03 · Curation & Discovery',
    title: 'Playlist Management',
    headline: 'SHAPE EVERY MOOD AND SESSION.',
    description:
      'Create custom playlists, manage your personal mixes directly from the Library overview, and import playlists across nine music platforms.',
    highlights: [
      'Create & organize custom playlists inline',
      'Unified search across songs, albums & playlists',
      'Browse and playlist metadata caching',
    ],
    verificationStatus: 'verified',
    verificationNote: 'Verified in LibraryScreen.kt and native playlist connectors.',
    screenId: 'playlists',
    accentColor: '#F97316',
    layoutVariant: 'dual-angled',
  },
  {
    id: 'spotify-import',
    eyebrow: '04 · Multi-Platform Import',
    title: 'Spotify & Platform Import',
    headline: 'BRING YOUR EXISTING TASTE WITH YOU.',
    description:
      'Native playlist import from Spotify, Apple Music, YouTube Music, Deezer, SoundCloud, JioSaavn, Gaana, NetEase, and QQ Music—including private Spotify & Apple Music Web Sign-In.',
    highlights: [
      'Private Web Sign-In for Spotify & Apple Music playlists',
      '9 supported platform connectors with native URL import',
      'Feeds directly into playback and offline download queues',
    ],
    verificationStatus: 'verified',
    verificationNote:
      'Verified in WebSignInDialog.kt, SpotifyPlaylistConnector.kt, and AppleMusicConnector.kt.',
    screenId: 'spotify-import',
    accentColor: '#4ADE80',
    layoutVariant: 'split-glow',
  },
  {
    id: 'synchronized-lyrics',
    eyebrow: '05 · LRCLIB Integration',
    title: 'Synchronized Lyrics',
    headline: 'EVERY LINE IN TIME WITH THE BEAT.',
    description:
      'Automatic lyrics matching via LRCLIB supporting word-level Enhanced LRC, line-by-line synced timestamps, and clean plain lyrics fallback with fuzzy title & channel cleaning.',
    highlights: [
      'Word-level Enhanced LRC & line-level synced timestamps',
      'Smart title cleaning for YouTube tracks & label channels',
      'Automatic fallback to plain lyrics when unsynced',
    ],
    verificationStatus: 'verified',
    verificationNote: 'Verified in LyricsRepositoryImpl.kt, LrclibMatcher.kt, and PlayerViewModel.kt.',
    screenId: 'lyrics',
    accentColor: '#5EEAD4',
    layoutVariant: 'lyrics-focus',
  },
  {
    id: 'offline-listening',
    eyebrow: '06 · Downloads & Updates',
    title: 'Offline Listening',
    headline: 'KEEP YOUR MUSIC READY ANYWHERE.',
    description:
      'Download tracks into your Downloaded Music collection for offline playback alongside built-in in-app update alerts directly from vibeeflow.netlify.app.',
    highlights: [
      'Dedicated Downloaded Music section for offline tracks',
      'Built-in update banner & 15-day grace enforcement',
      'Automatic manifest polling via AppUpdateManager',
    ],
    verificationStatus: 'verified',
    verificationNote: 'Verified in LibraryScreen.kt and AppUpdateManager.kt.',
    screenId: 'offline',
    accentColor: '#A78BFA',
    layoutVariant: 'minimal-card',
  },
];
