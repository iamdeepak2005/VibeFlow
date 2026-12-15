import React from 'react';
import {
  ChevronLeft,
  Download,
  Heart,
  ListMusic,
  MoreVertical,
  Pause,
  Play,
  Repeat,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Sparkles,
  CheckCircle2,
  Music2,
} from 'lucide-react';
import type { ScreenshotAsset, ScreenId } from '../config/screenshots';

interface AlbumArtworkProps {
  variant: ScreenshotAsset['artworkVariant'];
  className?: string;
}

export const AlbumArtwork: React.FC<AlbumArtworkProps> = ({ variant, className = '' }) => {
  switch (variant) {
    case 'crimson':
      return (
        <div
          className={`relative overflow-hidden bg-[#180306] ${className}`}
          style={{
            background:
              'radial-gradient(circle at 55% 32%, #DC2626 0%, #7F1D1D 42%, #19050B 88%)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/35" />
          <div
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[78%] h-[78%] rounded-full blur-md opacity-70"
            style={{
              background:
                'radial-gradient(circle, rgba(248, 113, 113, 0.85) 0%, rgba(59, 7, 100, 0.4) 65%, transparent 100%)',
            }}
          />
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 w-full h-full opacity-90"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="crimsonG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#EF4444" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="112" r="46" fill="#0B0509" fillOpacity="0.92" />
            <circle cx="100" cy="82" r="24" fill="#12070E" />
            <path
              d="M52 162 C68 124, 132 124, 148 162"
              fill="#090307"
              opacity="0.95"
            />
            <text
              x="100"
              y="42"
              textAnchor="middle"
              fill="url(#crimsonG)"
              fontSize="22"
              fontWeight="900"
              letterSpacing="3"
              fontFamily="sans-serif"
            >
              AFTERGLOW
            </text>
          </svg>
        </div>
      );
    case 'chrome':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'radial-gradient(circle at 30% 25%, #F8FAFC 0%, #94A3B8 40%, #334155 85%)',
          }}
        >
          <div
            className="absolute inset-4 rounded-2xl border border-white/50 opacity-60 rotate-12"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(148,163,184,0.2) 55%, rgba(15,23,42,0.5) 100%)',
            }}
          />
          <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/40 blur-lg" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.45),transparent_55%)]" />
        </div>
      );
    case 'amber':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'radial-gradient(circle at 50% 35%, #EA580C 0%, #7C2D12 50%, #140804 100%)',
          }}
        >
          <div className="absolute inset-x-6 top-5 bottom-3 rounded-t-full bg-gradient-to-b from-[#FDBA74]/30 via-[#9A3412]/50 to-black/80" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-[#FED7AA]/40" />
        </div>
      );
    case 'ocean':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'linear-gradient(155deg, #0E7490 0%, #1E3A8A 48%, #090D16 100%)',
          }}
        >
          <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-[#67E8F9]/30 blur-xl" />
          <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/75 to-transparent" />
          <div className="absolute left-1/2 bottom-6 -translate-x-1/2 w-24 h-24 rounded-full bg-[#BAE6FD]/20 blur-md" />
        </div>
      );
    case 'neon':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'linear-gradient(135deg, #1E1B4B 0%, #312E81 42%, #EA580C 78%, #FACC15 100%)',
          }}
        >
          <div className="absolute left-6 top-6 w-24 h-16 rounded-full bg-[#FB923C]/70 blur-xl rotate-[-15deg]" />
          <div className="absolute right-4 bottom-6 w-20 h-20 rounded-full bg-[#60A5FA]/40 blur-lg" />
        </div>
      );
    case 'solar':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'linear-gradient(160deg, #F59E0B 0%, #D97706 38%, #78350F 78%, #1C0D04 100%)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_35%,rgba(254,240,138,0.6),transparent_60%)]" />
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-black/75 to-transparent" />
        </div>
      );
    case 'emerald':
    default:
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'linear-gradient(145deg, #065F46 0%, #0F766E 45%, #061311 100%)',
          }}
        >
          <div className="absolute -right-4 top-4 w-28 h-28 rounded-full bg-[#4ADE80]/35 blur-xl" />
          <div className="absolute left-4 bottom-4 w-20 h-20 rounded-full bg-[#5EEAD4]/25 blur-lg" />
        </div>
      );
  }
};

interface MockAppScreenProps {
  asset: ScreenshotAsset;
  screenOverride?: ScreenId;
  compact?: boolean;
}

export const MockAppScreen: React.FC<MockAppScreenProps> = ({
  asset,
  screenOverride,
  compact = false,
}) => {
  // If user dropped an actual screenshot in public/screenshots/ and wired imageSrc, render it directly!
  if (asset.imageSrc) {
    return (
      <img
        src={asset.imageSrc}
        alt={`${asset.title} — VIBE FLOW Android screen`}
        className="h-full w-full object-cover object-top select-none"
        loading="lazy"
      />
    );
  }

  const activeScreen = screenOverride ?? asset.id;

  const backdropMap: Record<ScreenshotAsset['artworkVariant'], string> = {
    crimson: 'from-[#450A0A] via-[#170609] to-[#070709]',
    chrome: 'from-[#334155] via-[#111827] to-[#06070A]',
    amber: 'from-[#431407] via-[#1A0904] to-[#070608]',
    ocean: 'from-[#083344] via-[#0B172A] to-[#05070B]',
    neon: 'from-[#31102F] via-[#17122B] to-[#07060A]',
    solar: 'from-[#451A03] via-[#1C0D03] to-[#070608]',
    emerald: 'from-[#052E16] via-[#061814] to-[#05070A]',
  };

  if (activeScreen === 'library') {
    const tracks = [
      { title: 'Deep Current', artist: 'Kora Drift', dur: '3:42', v: 'ocean' as const },
      { title: 'Midnight Signal', artist: 'Nova Pulse', dur: '4:08', v: 'crimson' as const },
      { title: 'Chrome Echoes', artist: 'Mono Slate', dur: '3:15', v: 'chrome' as const },
      { title: 'Velocity Dreams', artist: 'Kairo & Sol', dur: '3:54', v: 'neon' as const },
    ];
    return (
      <div
        className={`h-full w-full bg-gradient-to-b ${backdropMap[asset.artworkVariant]} px-4 pt-9 pb-4 flex flex-col justify-between text-white select-none`}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-display text-sm font-bold tracking-tight">Your Library</span>
            <Search className="w-3.5 h-3.5 text-white/60" />
          </div>
          <div className="flex gap-1.5 mb-4">
            {['Songs', 'Albums', 'Artists'].map((tab, idx) => (
              <span
                key={tab}
                className={`px-2.5 py-1 rounded-full text-[9px] font-medium ${
                  idx === 0
                    ? 'bg-[#4ADE80] text-black'
                    : 'bg-white/10 text-white/75'
                }`}
              >
                {tab}
              </span>
            ))}
          </div>
          <div className="space-y-2.5">
            {tracks.map((t, idx) => (
              <div
                key={t.title}
                className={`flex items-center gap-2.5 rounded-xl p-1.5 ${
                  idx === 0 ? 'bg-white/10' : 'bg-white/[0.03]'
                }`}
              >
                <AlbumArtwork variant={t.v} className="w-9 h-9 rounded-lg shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold truncate">{t.title}</p>
                  <p className="text-[8.5px] text-white/55 truncate">{t.artist}</p>
                </div>
                <span className="text-[8.5px] text-white/45 font-mono">{t.dur}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini player bar */}
        <div className="rounded-2xl bg-black/55 border border-white/10 p-2 flex items-center gap-2 backdrop-blur-md">
          <AlbumArtwork variant="ocean" className="w-7 h-7 rounded-lg shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-[9.5px] font-semibold truncate">{asset.trackTitle}</p>
            <p className="text-[8px] text-white/55 truncate">{asset.trackArtist}</p>
          </div>
          <span className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center">
            <Pause className="w-3 h-3 fill-current" />
          </span>
        </div>
      </div>
    );
  }

  if (activeScreen === 'playlists') {
    return (
      <div
        className={`h-full w-full bg-gradient-to-b ${backdropMap[asset.artworkVariant]} px-4 pt-9 pb-4 flex flex-col justify-between text-white select-none`}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <ChevronLeft className="w-4 h-4 text-white/70" />
            <span className="text-[9.5px] text-white/70 font-medium">Playlist</span>
            <MoreVertical className="w-3.5 h-3.5 text-white/70" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <AlbumArtwork
              variant="neon"
              className="w-20 h-20 rounded-2xl shrink-0 shadow-lg ring-1 ring-white/15"
            />
            <div className="min-w-0">
              <span className="text-[8px] uppercase tracking-wider text-[#5EEAD4] font-semibold">
                Curated Mix
              </span>
              <h4 className="font-display text-sm font-extrabold leading-tight mt-0.5">
                Late Night Frequency
              </h4>
              <p className="text-[8.5px] text-white/60 mt-1">18 tracks · 1h 04m</p>
            </div>
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-full bg-[#4ADE80] text-black text-[9.5px] font-bold inline-flex items-center gap-1">
                <Play className="w-2.5 h-2.5 fill-current" /> Play All
              </span>
              <span className="p-1.5 rounded-full bg-white/10 text-white/80">
                <Shuffle className="w-3 h-3" />
              </span>
            </div>
            <ListMusic className="w-3.5 h-3.5 text-white/55" />
          </div>

          <div className="space-y-2">
            {[
              { n: '01', t: 'Velocity Dreams', a: 'Kairo & Sol' },
              { n: '02', t: 'Neon Skyline', a: 'Mira Vox' },
              { n: '03', t: 'Afterglow Pulse', a: 'Nova Pulse' },
              { n: '04', t: 'Horizon Static', a: 'Aiden Vale' },
            ].map((row, idx) => (
              <div
                key={row.n}
                className="flex items-center gap-2.5 py-1 border-b border-white/[0.06]"
              >
                <span
                  className={`text-[8.5px] font-mono ${
                    idx === 0 ? 'text-[#4ADE80]' : 'text-white/40'
                  }`}
                >
                  {row.n}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[10px] font-medium truncate ${
                      idx === 0 ? 'text-[#4ADE80]' : 'text-white'
                    }`}
                  >
                    {row.t}
                  </p>
                  <p className="text-[8px] text-white/50 truncate">{row.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[8px] text-center text-white/40 uppercase tracking-widest">
          Replaceable Mockup UI
        </div>
      </div>
    );
  }

  if (activeScreen === 'lyrics') {
    const lines = [
      { time: '01:18', text: 'City lights dissolve into the bassline', active: false },
      { time: '01:23', text: 'Drifting past the static in the dark', active: false },
      { time: '01:28', text: 'Every frequency pulls me closer', active: true },
      { time: '01:33', text: 'Hold the rhythm till the morning comes', active: false },
      { time: '01:39', text: 'Silent echoes fade across the glass', active: false },
    ];
    return (
      <div
        className={`h-full w-full bg-gradient-to-b ${backdropMap[asset.artworkVariant]} px-4 pt-9 pb-4 flex flex-col justify-between text-white select-none`}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <AlbumArtwork variant="amber" className="w-7 h-7 rounded-md shrink-0" />
              <div className="min-w-0">
                <p className="text-[9.5px] font-semibold truncate">{asset.trackTitle}</p>
                <p className="text-[8px] text-white/55 truncate">{asset.trackArtist}</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#5EEAD4]/15 text-[#5EEAD4] text-[7.5px] font-mono">
              LRCLIB
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {lines.map((line) => (
              <div key={line.time} className="space-y-0.5">
                <span className="text-[7px] font-mono text-white/30">{line.time}</span>
                <p
                  className={`font-display leading-snug transition-colors ${
                    line.active
                      ? 'text-[13px] font-extrabold text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                      : 'text-[11px] font-semibold text-white/35'
                  }`}
                >
                  {line.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-white/10">
          <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden mb-2">
            <div className="h-full w-[58%] rounded-full bg-[#5EEAD4]" />
          </div>
          <div className="flex items-center justify-between text-[8px] text-white/50 font-mono">
            <span>01:28</span>
            <span>03:44</span>
          </div>
        </div>
      </div>
    );
  }

  if (activeScreen === 'spotify-import') {
    return (
      <div
        className={`h-full w-full bg-gradient-to-b ${backdropMap.emerald} px-4 pt-9 pb-4 flex flex-col justify-between text-white select-none`}
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-[9px] uppercase tracking-widest text-[#4ADE80] font-semibold">
              Import Bridge
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#4ADE80]" />
          </div>
          <h4 className="font-display text-base font-extrabold leading-tight mb-1.5">
            Spotify Library Sync
          </h4>
          <p className="text-[9px] text-white/65 leading-relaxed mb-4">
            Connect your account to match and organize playlists inside VIBE FLOW.
          </p>

          <div className="space-y-2">
            {[
              { name: 'Liked Songs', count: '240 tracks', done: true },
              { name: 'Midnight Synth', count: '42 tracks', done: true },
              { name: 'Focus & Flow', count: '68 tracks', done: false },
            ].map((pl) => (
              <div
                key={pl.name}
                className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2 flex items-center justify-between"
              >
                <div>
                  <p className="text-[10px] font-semibold">{pl.name}</p>
                  <p className="text-[8px] text-white/50">{pl.count}</p>
                </div>
                {pl.done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" />
                ) : (
                  <span className="text-[8px] font-mono text-white/50">Queued</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-full bg-[#4ADE80] py-2 text-center text-[10px] font-bold text-black">
          Import Selected Playlists
        </div>
      </div>
    );
  }

  if (activeScreen === 'home') {
    return (
      <div
        className={`h-full w-full bg-gradient-to-b ${backdropMap[asset.artworkVariant]} px-4 pt-9 pb-4 flex flex-col justify-between text-white select-none`}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[8px] uppercase tracking-widest text-white/50">VIBE FLOW</p>
              <h4 className="font-display text-sm font-extrabold">Evening Session</h4>
            </div>
            <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
              <Music2 className="w-3 h-3 text-[#4ADE80]" />
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {(['crimson', 'ocean', 'neon', 'solar'] as const).map((variant, idx) => (
              <div key={variant} className="rounded-xl bg-white/[0.06] p-1.5">
                <AlbumArtwork variant={variant} className="w-full aspect-square rounded-lg mb-1.5" />
                <p className="text-[9px] font-semibold truncate">
                  {['Afterglow', 'Tidal Glass', 'Night Drive', 'Horizon'][idx]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-black/55 border border-white/10 p-2 flex items-center gap-2">
          <AlbumArtwork variant="solar" className="w-7 h-7 rounded-lg shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-[9.5px] font-semibold truncate">{asset.trackTitle}</p>
            <p className="text-[8px] text-white/55 truncate">{asset.trackArtist}</p>
          </div>
          <Play className="w-3.5 h-3.5 text-white fill-current mr-1" />
        </div>
      </div>
    );
  }

  if (activeScreen === 'offline') {
    return (
      <div
        className={`h-full w-full bg-gradient-to-b ${backdropMap.chrome} px-4 pt-9 pb-4 flex flex-col justify-between text-white select-none`}
      >
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-display text-sm font-bold">Offline Ready</span>
            <Download className="w-3.5 h-3.5 text-[#5EEAD4]" />
          </div>
          <p className="text-[8.5px] text-white/55 mb-3">
            Cached tracks where supported by your audio source.
          </p>
          <div className="space-y-2">
            {[
              { t: 'Chrome Echoes', a: 'Mono Slate', s: 'Cached' },
              { t: 'Silver Static', a: 'Kora Drift', s: 'Cached' },
              { t: 'Quiet Pulse', a: 'Sora Lune', s: 'Available' },
            ].map((item) => (
              <div
                key={item.t}
                className="rounded-xl bg-white/[0.06] px-2.5 py-2 flex items-center justify-between"
              >
                <div>
                  <p className="text-[10px] font-semibold">{item.t}</p>
                  <p className="text-[8px] text-white/50">{item.a}</p>
                </div>
                <span className="text-[8px] font-mono text-[#5EEAD4]">{item.s}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="text-[8px] text-center text-white/40 uppercase tracking-widest">
          Replaceable Mockup UI
        </div>
      </div>
    );
  }

  // Default: Immersive Now Playing screen (inspired directly by RESONATE phone screens)
  return (
    <div
      className={`h-full w-full bg-gradient-to-b ${backdropMap[asset.artworkVariant]} px-4 pt-9 pb-3.5 flex flex-col justify-between text-white select-none`}
    >
      {/* Header */}
      <div className="flex items-center justify-between text-[9px] text-white/75">
        <ChevronLeft className="w-3.5 h-3.5 opacity-75" />
        <span className="font-medium tracking-tight truncate">Playing Your Songs</span>
        <MoreVertical className="w-3.5 h-3.5 opacity-75" />
      </div>

      {/* Main Album Artwork */}
      <div className={`my-2 ${compact ? 'px-0.5' : 'px-1'}`}>
        <AlbumArtwork
          variant={asset.artworkVariant}
          className="w-full aspect-square rounded-2xl shadow-[0_18px_36px_rgba(0,0,0,0.65)] ring-1 ring-white/15"
        />
      </div>

      {/* Track info + Go to Album pill */}
      <div className="flex items-center justify-between gap-2 mt-1">
        <div className="min-w-0">
          <p className="font-display text-[13px] font-bold leading-tight truncate">
            {asset.trackTitle}
          </p>
          <p className="text-[9.5px] text-white/60 truncate mt-0.5">{asset.trackArtist}</p>
        </div>
        <span className="shrink-0 px-2 py-1 rounded-full bg-white/10 border border-white/10 text-[8px] font-medium text-white/85">
          Go to Album
        </span>
      </div>

      {/* Scrubber */}
      <div className="mt-2.5">
        <div className="relative h-1 w-full rounded-full bg-white/15">
          <div className="h-full w-[62%] rounded-full bg-white relative">
            <span className="absolute -right-1 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white shadow" />
          </div>
        </div>
        <div className="flex justify-between text-[8px] text-white/50 font-mono mt-1">
          <span>2:29</span>
          <span>3:52</span>
        </div>
      </div>

      {/* Transport Controls */}
      <div className="flex items-center justify-between px-1 my-1.5">
        <Shuffle className="w-3 h-3 text-white/55" />
        <SkipBack className="w-4 h-4 text-white fill-current" />
        <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-md">
          <Pause className="w-4 h-4 fill-current" />
        </span>
        <SkipForward className="w-4 h-4 text-white fill-current" />
        <Repeat className="w-3 h-3 text-white/55" />
      </div>

      {/* Bottom Dock */}
      <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[8px] text-white/70">
        <span className="px-2 py-0.5 rounded-full bg-white/10 text-white font-medium">
          Your Songs
        </span>
        <span>Playlists</span>
        <span>Lyrics</span>
        <Heart className="w-3 h-3 text-white/75" />
      </div>
    </div>
  );
};
