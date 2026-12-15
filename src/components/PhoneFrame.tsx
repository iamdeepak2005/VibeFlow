import React from 'react';

interface PhoneFrameProps {
  children: React.ReactNode;
  className?: string;
  showStatusBar?: boolean;
  gloss?: boolean;
  bezelGlow?: string;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  className = '',
  showStatusBar = true,
  gloss = true,
  bezelGlow,
}) => {
  return (
    <div
      className={`relative rounded-[42px] p-[9px] bg-gradient-to-b from-[#3A3E47] via-[#1B1E24] to-[#0D0F14] shadow-[0_32px_80px_-14px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.08)] ${className}`}
      style={
        bezelGlow
          ? {
              boxShadow: `0 32px 80px -14px rgba(0,0,0,0.95), 0 0 60px -18px ${bezelGlow}, 0 0 0 1px rgba(255,255,255,0.1)`,
            }
          : undefined
      }
    >
      {/* Subtle metallic side buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[2px] top-[92px] h-8 w-[2.5px] rounded-l bg-white/25"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2px] top-[134px] h-12 w-[2.5px] rounded-l bg-white/20"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-[112px] h-14 w-[2.5px] rounded-r bg-white/25"
      />

      {/* Inner Display */}
      <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-[#06070A] ring-1 ring-white/10">
        {/* Android punch-hole / status overlay */}
        {showStatusBar && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-2.5 text-[10px] font-medium tracking-tight text-white/90">
            <span>9:41</span>
            <div className="h-3.5 w-16 rounded-full bg-black/95 ring-1 ring-white/10 flex items-center justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1C2430] ring-1 ring-white/20" />
            </div>
            <div className="flex items-center gap-1 opacity-90">
              <span className="inline-block h-2 w-3 rounded-[2px] border border-white/60 relative">
                <span className="absolute inset-[1px] right-[2px] bg-white rounded-[1px]" />
              </span>
            </div>
          </div>
        )}

        {/* Screen Content */}
        <div className="relative h-full w-full">{children}</div>

        {/* Subtle top screen glass specular sheen */}
        {gloss && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 rounded-[34px]"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 26%, transparent 52%)',
            }}
          />
        )}
      </div>
    </div>
  );
};
