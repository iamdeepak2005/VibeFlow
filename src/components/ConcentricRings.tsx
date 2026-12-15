import React from 'react';

interface ConcentricRingsProps {
  className?: string;
  ringCount?: number;
  centerY?: string;
}

export const ConcentricRings: React.FC<ConcentricRingsProps> = ({
  className = '',
  ringCount = 6,
  centerY = '42%',
}) => {
  const rings = Array.from({ length: ringCount }, (_, index) => {
    const step = index + 1;
    const size = 260 + step * 195;
    const opacity = Math.max(0.025, 0.13 - index * 0.018);
    return { size, opacity, index };
  });

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle deep ambient glow behind center */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full blur-[120px] opacity-25"
        style={{
          top: centerY,
          background:
            'radial-gradient(circle, rgba(94, 234, 212, 0.18) 0%, rgba(74, 222, 128, 0.06) 42%, transparent 74%)',
        }}
      />

      {rings.map((ring) => (
        <div
          key={ring.index}
          className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border ${
            ring.index % 2 === 0 ? 'animate-ring-slow' : 'animate-ring-slower'
          }`}
          style={{
            top: centerY,
            width: `${ring.size}px`,
            height: `${ring.size}px`,
            borderColor: `rgba(110, 231, 215, ${ring.opacity})`,
            boxShadow:
              ring.index < 2
                ? `inset 0 0 24px rgba(94, 234, 212, ${ring.opacity * 0.25})`
                : undefined,
          }}
        />
      ))}
    </div>
  );
};
