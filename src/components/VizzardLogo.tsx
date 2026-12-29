import { memo } from 'react';

interface VizzardLogoProps {
  className?: string;
}

/**
 * Pixel-art "Vz" brand monogram on a warm creme rounded squircle tile.
 */
export const VizzardLogo = memo(function VizzardLogo({
  className = 'w-8 h-8',
}: VizzardLogoProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center shrink-0 rounded-[9px] bg-[#F4EFE2] border border-[#1D1D1B]/[0.09] shadow-[0_1px_2px_rgba(29,29,27,0.06)] overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 22 22"
        className="w-[82%] h-[82%] block"
        fill="#1A1A18"
        shapeRendering="crispEdges"
      >
        {/* Pixel uppercase V (x: 3..10, y: 5..16) */}
        <rect x="3" y="5" width="2" height="6" />
        <rect x="9" y="5" width="2" height="6" />
        <rect x="4" y="11" width="2" height="2" />
        <rect x="8" y="11" width="2" height="2" />
        <rect x="5" y="13" width="2" height="2" />
        <rect x="7" y="13" width="2" height="2" />
        <rect x="6" y="15" width="2" height="2" />

        {/* Pixel lowercase z (x: 12..18, y: 9..16) */}
        <rect x="12" y="9" width="7" height="2" />
        <rect x="16" y="11" width="2" height="1" />
        <rect x="15" y="12" width="2" height="1" />
        <rect x="14" y="13" width="2" height="1" />
        <rect x="13" y="14" width="2" height="1" />
        <rect x="12" y="15" width="7" height="2" />
      </svg>
    </span>
  );
});
