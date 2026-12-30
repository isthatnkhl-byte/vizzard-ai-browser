import { memo } from 'react';

interface VizzardLogoProps {
  className?: string;
}

/**
 * Cleaned, razor-sharp pixel-art "Vz" brand monogram on a warm cream rounded tile.
 * Mirrors /public/favicon.svg and /public/logo.png identically at every DPI.
 */
export const VizzardLogo = memo(function VizzardLogo({
  className = 'w-8 h-8',
}: VizzardLogoProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 28 28"
        className="w-full h-full block"
        role="presentation"
      >
        <rect
          x="0.5"
          y="0.5"
          width="27"
          height="27"
          rx="6.4"
          fill="#F5EFE2"
          stroke="#E3DBCC"
          strokeWidth="0.8"
        />
        <g transform="translate(4 6)" fill="#141413" shapeRendering="crispEdges">
          {/* Uppercase pixel V */}
          <rect x="0" y="0" width="4" height="5" />
          <rect x="7" y="0" width="4" height="5" />
          <rect x="1" y="5" width="4" height="1" />
          <rect x="6" y="5" width="4" height="1" />
          <rect x="2" y="6" width="3" height="4" />
          <rect x="6" y="6" width="3" height="4" />
          <rect x="3" y="10" width="5" height="4" />
          <rect x="4" y="14" width="3" height="1" />
          <rect x="5" y="15" width="1" height="1" />
          {/* Lowercase pixel z */}
          <rect x="12" y="7" width="8" height="2" />
          <rect x="16" y="9" width="3" height="1" />
          <rect x="15" y="10" width="3" height="1" />
          <rect x="14" y="11" width="3" height="1" />
          <rect x="13" y="12" width="3" height="1" />
          <rect x="12" y="13" width="8" height="2" />
        </g>
      </svg>
    </span>
  );
});
