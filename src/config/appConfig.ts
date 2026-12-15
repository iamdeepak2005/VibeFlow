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
  /** Update once your custom domain is purchased (used for QR codes, canonical links & docs) */
  productionDomain: 'https://REPLACE_WITH_YOUR_DOMAIN',
  /** Update after inspecting the Android Gradle configuration (applicationId) */
  androidPackageId: 'REPLACE_WITH_ACTUAL_ANDROID_PACKAGE_ID',
  /** Update after inspecting AndroidManifest.xml intent filters */
  deepLinkScheme: 'REPLACE_WITH_ACTUAL_DEEP_LINK_SCHEME',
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
 * Feature Showcase Data
 *
 * IMPORTANT:
 * Because the mobile application repository is outside this workspace,
 * every feature below defaults to `intended_pending_audit` until you inspect
 * the actual Android source code and flip `verificationStatus` to `'verified'`.
 */
export const APP_FEATURES: AppFeatureItem[] = [
  {
    id: 'music-playback',
    eyebrow: '01 · Playback Engine',
    title: 'Music Playback',
    headline: 'PURE AUDIO. ZERO DISTRACTIONS.',
    description:
      'Designed around immersive dark player surfaces, responsive artwork framing, seamless scrubbing, and uninterrupted queue control.',
    highlights: [
      'Full-bleed album artwork presentation',
      'Precision playback scrubbing & queue control',
      'Intended core music player experience',
    ],
    verificationStatus: 'intended_pending_audit',
    verificationNote: 'Verify player implementation details in the Android app source before launch.',
    screenId: 'player',
    accentColor: '#EF4444',
    layoutVariant: 'right-phone',
  },
  {
    id: 'personal-library',
    eyebrow: '02 · Collection',
    title: 'Personal Music Library',
    headline: 'EVERY TRACK, INSTANTLY AT HAND.',
    description:
      'Organize songs, albums, and artists into a unified library built for rapid browsing and effortless discovery across your collection.',
    highlights: [
      'Unified track, album & artist browsing',
      'Fast search and instant filtering',
      'Clean dark visual hierarchy',
    ],
    verificationStatus: 'intended_pending_audit',
    verificationNote: 'Confirm supported library sources and indexing in the mobile repository.',
    screenId: 'library',
    accentColor: '#38BDF8',
    layoutVariant: 'left-phone',
  },
  {
    id: 'playlist-management',
    eyebrow: '03 · Curation',
    title: 'Playlist Management',
    headline: 'SHAPE EVERY MOOD AND SESSION.',
    description:
      'Create custom playlists, curate track order, and group your favorite listens with fluid touch gestures.',
    highlights: [
      'Create, rename & organize playlists',
      'Track ordering & cover previews',
      'Built for mobile-first curation',
    ],
    verificationStatus: 'intended_pending_audit',
    verificationNote: 'Verify playlist persistence and reordering features in the Android app source.',
    screenId: 'playlists',
    accentColor: '#F97316',
    layoutVariant: 'dual-angled',
  },
  {
    id: 'spotify-import',
    eyebrow: '04 · Library Migration',
    title: 'Spotify Library Import',
    headline: 'BRING YOUR EXISTING TASTE WITH YOU.',
    description:
      'Planned and designed to connect your Spotify account so you can bring your existing playlists and saved tracks into VIBE FLOW.',
    highlights: [
      'Spotify account connection workflow',
      'Playlist & track import mapping',
      'Audit implementation status in source before advertising',
    ],
    verificationStatus: 'intended_pending_audit',
    verificationNote: 'Pending source verification: confirm Spotify OAuth and import completeness.',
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
      'Automatic lyrics lookup powered by LRCLIB, presenting time-synced lines smoothly alongside playback whenever timestamps are available.',
    highlights: [
      'Automatic retrieval via LRCLIB',
      'Time-synced line highlighting when timestamps exist',
      'Clean fallback to plain lyrics when unsynced',
    ],
    verificationStatus: 'intended_pending_audit',
    verificationNote: 'Confirm LRCLIB client and sync fallback behavior in the Android repository.',
    screenId: 'lyrics',
    accentColor: '#5EEAD4',
    layoutVariant: 'lyrics-focus',
  },
  {
    id: 'offline-listening',
    eyebrow: '06 · Provider-Dependent Capability',
    title: 'Offline Listening',
    headline: 'KEEP LISTENING WHERE SUPPORTED.',
    description:
      'Supports offline playback where permitted by the underlying audio provider, ensuring clear expectations around availability.',
    highlights: [
      'Available strictly where supported by audio provider',
      'No misleading offline guarantees',
      'Verify exact provider support in mobile source',
    ],
    verificationStatus: 'intended_pending_audit',
    verificationNote: 'Confirm which audio providers allow offline caching in the Android source.',
    screenId: 'offline',
    accentColor: '#A78BFA',
    layoutVariant: 'minimal-card',
  },
];
