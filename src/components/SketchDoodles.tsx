import type { SVGProps } from 'react';

type SketchProps = SVGProps<SVGSVGElement> & {
  className?: string;
};

/**
 * Hand-drawn sketchy gouache & charcoal-ink illustrations inspired by Quotient.
 * All tokens automatically adapt to Light (#FCF9F4 / #31231D) and Dark (#120E0C / #FAF5EE) via CSS variables.
 */

export function SketchPieCard({ className = 'w-28 h-28', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 120 116"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Tilted gouache backing card */}
      <path
        d="M19 20C45 16 78 15 102 18C105 42 106 72 101 97C74 100 42 99 17 95C15 70 15 44 19 20Z"
        fill="var(--accent-cobalt)"
        transform="rotate(-4 60 58)"
      />
      <path
        d="M20 21C46 17 77 16 101 19C104 43 105 71 100 96C73 99 43 98 18 94C16 70 16 45 20 21Z"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(-4 60 58)"
      />
      {/* Paper foreground swatch */}
      <path
        d="M24 25C50 22 78 22 97 25C99 47 99 70 96 90C71 92 45 92 23 89C21 68 22 46 24 25Z"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sketchy multi-color pie segments */}
      <path
        d="M60 58L60 34C73 34 84 44 84 58Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M60 58L84 58C84 71 73 82 60 82C51 82 43 77 39 70Z"
        fill="var(--accent-pink)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M60 58L39 70C35 63 36 53 41 45L60 58Z"
        fill="var(--accent-orange)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M60 58L41 45C46 38 52 34 60 34Z"
        fill="var(--accent-green)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Loose pen cross-hatching on upper rim */}
      <path
        d="M64 38L69 34M69 42L75 37M74 47L80 42M30 82L41 82M30 77L37 77"
        stroke="var(--sketch-ink)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Floating ochre margin star */}
      <path
        d="M104 12L106 17L111 18L107 21L108 26L104 23L100 26L101 21L97 18L102 17Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SketchKeyTag({ className = 'w-20 h-20', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 96 92"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Cobalt tag card behind key */}
      <path
        d="M52 18L81 26L74 58L46 50Z"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M55 32L71 36M53 39L66 42"
        stroke="var(--sketch-paper)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Cream paper ring & tangerine key */}
      <circle
        cx="31"
        cy="47"
        r="16"
        fill="var(--accent-orange)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
      />
      <circle
        cx="29"
        cy="47"
        r="6"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
      />
      <path
        d="M46 47L82 47L82 57L76 57L76 52L70 52L70 58L63 58L63 51L46 51"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sketchy sparkles */}
      <path
        d="M14 23L14 31M10 27L18 27M79 69L83 75M76 74L84 70"
        stroke="var(--sketch-ink)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SketchPaperPlane({ className = 'w-24 h-20', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 112 88"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Dashed hand-drawn loop flight trail */}
      <path
        d="M8 66C19 52 29 53 32 62C35 70 25 75 21 67C16 56 29 43 44 43"
        stroke="var(--accent-cobalt)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      {/* Blossom pink top wing */}
      <path
        d="M40 38L99 16L62 56Z"
        fill="var(--accent-pink)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cream folded crease */}
      <path
        d="M62 56L99 16L74 66Z"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tangerine under-fold */}
      <path
        d="M62 56L62 71L74 61Z"
        fill="var(--accent-orange)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Motion hatch ticks */}
      <path
        d="M93 34L103 31M89 43L98 41"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SketchShieldSeal({ className = 'w-20 h-20', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 92 96"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Tilted ochre background stamp */}
      <path
        d="M22 17L72 13L76 62C68 74 52 84 44 86C33 82 22 72 18 59Z"
        fill="var(--accent-yellow)"
        opacity="0.7"
        transform="rotate(5 47 50)"
      />
      {/* Botanical green shield */}
      <path
        d="M46 14C58 17 69 20 75 21C75 45 71 67 46 82C21 67 17 45 17 21C23 20 34 17 46 14Z"
        fill="var(--accent-green)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner cream seal */}
      <path
        d="M46 23C54 25 62 27 67 28C66 46 63 61 46 72C29 61 26 46 25 28C30 27 38 25 46 23Z"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bold coral checkmark */}
      <path
        d="M36 48L43 55L58 38"
        stroke="var(--accent-orange)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 48L43 55L58 38"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SketchNotebookStudio({ className = 'w-28 h-24', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 124 102"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Colored margin sticky tabs */}
      <path
        d="M90 25L105 23L106 34L91 36Z"
        fill="var(--accent-pink)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M90 42L108 41L108 52L90 53Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M89 59L103 59L102 70L88 70Z"
        fill="var(--accent-green)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Notebook cover */}
      <rect
        x="24"
        y="15"
        width="68"
        height="74"
        rx="7"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
      />
      {/* Cobalt spine band */}
      <path
        d="M24 22C24 18 27 15 31 15L41 15L41 89L31 89C27 89 24 86 24 82Z"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
      />
      {/* Sketchy ruled lines */}
      <path
        d="M49 34L81 33M49 45L83 44M49 56L78 56M49 67L72 67"
        stroke="var(--sketch-ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Tilted ochre pencil across corner */}
      <g transform="rotate(-24 84 68)">
        <rect
          x="65"
          y="63"
          width="42"
          height="10"
          rx="2"
          fill="var(--accent-yellow)"
          stroke="var(--sketch-ink)"
          strokeWidth="1.8"
        />
        <path
          d="M65 63L55 68L65 73Z"
          fill="var(--accent-cream)"
          stroke="var(--sketch-ink)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M58 66.5L55 68L58 69.5Z" fill="var(--sketch-ink)" />
      </g>
    </svg>
  );
}

export function SketchBrowserWindow({ className = 'w-24 h-20', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 116 90"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Offset cobalt backdrop */}
      <rect
        x="18"
        y="18"
        width="84"
        height="58"
        rx="8"
        fill="var(--accent-cobalt)"
        opacity="0.22"
        transform="rotate(2.5 60 47)"
      />
      {/* Main sketchy frame */}
      <rect
        x="13"
        y="14"
        width="84"
        height="58"
        rx="8"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
      />
      {/* Top chrome strip */}
      <path d="M13 30L97 30" stroke="var(--sketch-ink)" strokeWidth="1.8" />
      <circle cx="24" cy="22" r="2.6" fill="var(--accent-orange)" stroke="var(--sketch-ink)" strokeWidth="1.2" />
      <circle cx="34" cy="22" r="2.6" fill="var(--accent-yellow)" stroke="var(--sketch-ink)" strokeWidth="1.2" />
      <circle cx="44" cy="22" r="2.6" fill="var(--accent-green)" stroke="var(--sketch-ink)" strokeWidth="1.2" />
      {/* Mini blocks */}
      <rect
        x="23"
        y="38"
        width="34"
        height="24"
        rx="4"
        fill="var(--accent-pink)"
        fillOpacity="0.45"
        stroke="var(--sketch-ink)"
        strokeWidth="1.6"
      />
      <path
        d="M64 42L87 42M64 50L84 50M64 58L78 58"
        stroke="var(--sketch-ink)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Tiny floating star */}
      <path
        d="M99 11L101 16L106 17L102 20L103 25L99 22L95 25L96 20L92 17L97 16Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Expressive hand-drawn gouache marker underline under display words (zero layout width impact) */
export function SketchMarginUnderline({
  color = 'var(--accent-orange)',
  className = 'h-3 -bottom-1',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 right-0 block w-full ${className}`}
    >
      <path
        d="M3 12C48 6 124 4 176 9"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M6 13.5C52 8.5 126 6.5 174 11"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Small hand-inked curly margin arrow pointing gently toward an interaction */
export function SketchCurvedArrow({
  color = 'var(--accent-cobalt)',
  className = 'w-12 h-10',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 56 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 10C18 8 34 14 42 33"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M33 30L43 35L47 24"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn 4-point sparkle with gouache center */
export function SketchMarginSparkle({
  color = 'var(--accent-yellow)',
  className = 'w-7 h-7',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M18 3C19.5 12 24 16.5 33 18C24 19.5 19.5 24 18 33C16.5 24 12 19.5 3 18C12 16.5 16.5 12 18 3Z"
        fill={color}
        stroke="var(--sketch-ink)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Quotient signature monospace ASCII operator scatter (+ - ÷ × = ±) for gouache slab corners */
export function QuotientAsciiCluster({
  variant = 'light',
  align = 'right',
  className = '',
}: {
  variant?: 'light' | 'ink';
  align?: 'left' | 'right';
  className?: string;
}) {
  const rows =
    align === 'right'
      ? [
          '+ − + + ÷ × ÷ = = ±',
          '  × ± ÷ + + =     = ±',
          '    × + = = = −   ÷ −',
          '        × ÷ = × + ÷',
          '              = ÷',
        ]
      : [
          '− = + ±',
          '+ ± × −',
          '= − = ±',
          '  ±  ÷ = × × =',
          '       + × × −',
        ];

  return (
    <pre
      aria-hidden="true"
      className={`pointer-events-none select-none font-mono text-[11px] sm:text-[13px] leading-[1.15] tracking-[0.04em] whitespace-pre ${
        variant === 'light'
          ? 'text-[#FCF9F4]/88'
          : 'text-[#2D201A]/75 dark:text-[#FAF4EB]/70'
      } ${className}`}
    >
      {rows.join('\n')}
    </pre>
  );
}

/** Quotient hero-style compact bright yellow checklist sticker with coral check circles */
export function QuotientChecklistSticker({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" aria-hidden="true" className={className}>
      <path
        d="M15 9L51 11L44 51L8 49Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="21" r="3" fill="var(--accent-pink)" stroke="var(--sketch-ink)" strokeWidth="1.3" />
      <circle cx="18" cy="31" r="3" fill="var(--accent-pink)" stroke="var(--sketch-ink)" strokeWidth="1.3" />
      <circle cx="16" cy="41" r="3" fill="var(--accent-pink)" stroke="var(--sketch-ink)" strokeWidth="1.3" />
      <path
        d="M27 21H42M25 31H40M23 41H37"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M4 22H12M3 31H10"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/** Simple Quotient cream hand-drawn puffy cloud margin accent */
export function QuotientCloudSticker({ className = 'w-20 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 72" fill="none" aria-hidden="true" className={className}>
      <path
        d="M24 58C13 58 6 50 6 41C6 32 13 25 22 25C25 14 35 7 48 7C62 7 73 16 75 29C78 27 82 26 86 26C97 26 105 34 105 43C105 52 97 58 87 58H24Z"
        fill="var(--sketch-paper)"
      />
      <path
        d="M52 58H87C97 58 105 52 105 43C105 34 97 26 86 26C82 26 78 27 75 29C73 16 62 7 48 7"
        stroke="var(--sketch-ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Quotient large centered editorial illustration (cobalt megaphone + hand passing envelope over board) */
export function QuotientMegaphoneShowcase({ className = 'w-64 h-40 sm:w-80 sm:h-48' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 190" fill="none" aria-hidden="true" className={className}>
      {/* Background workspace sheet */}
      <path
        d="M96 34L226 16L242 98L112 114Z"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M114 48H152M116 62H144" stroke="var(--sketch-ink)" strokeWidth="1.6" strokeLinecap="round" />

      {/* Main tilted board */}
      <rect
        x="116"
        y="46"
        width="186"
        height="118"
        rx="6"
        transform="rotate(-4 209 105)"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
      />
      {/* Cobalt header bar inside board */}
      <rect
        x="130"
        y="80"
        width="154"
        height="18"
        rx="4"
        transform="rotate(-4 207 89)"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.6"
      />
      <path d="M135 60H156M196 55H214M252 51H270" stroke="var(--sketch-ink)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M142 122H260M144 137H238" stroke="var(--sketch-ink)" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />

      {/* Vivid Cobalt Blue Megaphone anchored left */}
      <path
        d="M118 168L130 142L144 146L134 169Z"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M90 100C78 108 72 130 82 148C89 162 106 168 119 164L174 150L154 78L90 100Z"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <ellipse
        cx="95"
        cy="132"
        rx="20"
        ry="31"
        transform="rotate(-12 95 132)"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
      />
      <ellipse
        cx="96"
        cy="133"
        rx="9"
        ry="14"
        transform="rotate(-12 96 133)"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
      />
      {/* Motion rays left of megaphone */}
      <path
        d="M52 94L67 104M42 124L59 125M52 152L67 146"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Coral Envelope held by sketched hand on right */}
      <g transform="rotate(9 258 122)">
        <rect
          x="228"
          y="96"
          width="58"
          height="38"
          rx="4"
          fill="var(--accent-orange)"
          stroke="var(--sketch-ink)"
          strokeWidth="2"
        />
        <rect
          x="245"
          y="105"
          width="24"
          height="17"
          rx="2"
          fill="var(--sketch-paper)"
          stroke="var(--sketch-ink)"
          strokeWidth="1.6"
        />
        <path
          d="M246 106L257 115L268 106"
          stroke="var(--sketch-ink)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
      {/* Simple continuous line hand & cuff */}
      <path
        d="M276 92C285 92 293 97 302 103L342 128M274 128C285 131 294 134 305 140L338 162"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M66 168H298"
        stroke="var(--sketch-ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Bold Quotient Footer Envelope / Folder Artwork for bottom-left anchor */
export function QuotientFooterArtwork({ className = 'w-72 h-56 sm:w-[340px] sm:h-[260px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 270" fill="none" aria-hidden="true" className={className}>
      {/* Speed lines sweeping right */}
      <path
        d="M210 68H245M264 68H322M210 88H302M284 190H342M266 212H346"
        stroke="var(--sketch-ink)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Blossom Pink back flap */}
      <path
        d="M0 10L178 10C188 10 194 18 191 27L160 120L0 120Z"
        fill="var(--accent-pink)"
        stroke="var(--sketch-ink)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M18 14L104 92L188 14" stroke="var(--sketch-ink)" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Vivid Yellow lower gusset */}
      <path
        d="M0 116L138 116L138 262L0 262Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M22 146H84M22 162H96M44 176H76" stroke="var(--sketch-ink)" strokeWidth="2.6" strokeLinecap="round" />

      {/* Cream tilted pocket card with deep green wax seal */}
      <path
        d="M96 98C99 90 107 85 116 85H238C249 85 256 95 253 106L212 246C209 256 200 262 190 262H72C61 262 54 252 57 241Z"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
      <ellipse
        cx="154"
        cy="172"
        rx="18"
        ry="24"
        transform="rotate(8 154 172)"
        fill="var(--accent-green)"
        stroke="var(--sketch-ink)"
        strokeWidth="3"
      />
    </svg>
  );
}

/** Hand-drawn stacked browser tabs matching Vizzard's multi-workspace chrome */
export function SketchTabStack({ className = 'w-28 h-24', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 128 104"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Back tilted orange card */}
      <path
        d="M22 24C22 19 26 15 31 15H60L66 23H103C108 23 112 27 112 32V74C112 79 108 83 103 83H31C26 83 22 79 22 74Z"
        fill="var(--accent-orange)"
        opacity="0.78"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
        transform="rotate(4 67 49)"
      />
      {/* Main cream tab window */}
      <path
        d="M14 29C14 24 18 20 23 20H49L56 29H98C103 29 107 33 107 38V81C107 86 103 90 98 90H23C18 90 14 86 14 81Z"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Active cobalt tab cap */}
      <path
        d="M14 29C14 24 18 20 23 20H49L56 29H14Z"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Mini address bar & traffic dots */}
      <path d="M14 40H107" stroke="var(--sketch-ink)" strokeWidth="1.7" />
      <circle cx="24" cy="34.5" r="2.2" fill="var(--accent-pink)" stroke="var(--sketch-ink)" strokeWidth="1.1" />
      <circle cx="32" cy="34.5" r="2.2" fill="var(--accent-yellow)" stroke="var(--sketch-ink)" strokeWidth="1.1" />
      <rect x="42" y="32" width="54" height="5" rx="2.5" fill="var(--accent-cream)" stroke="var(--sketch-ink)" strokeWidth="1.2" />
      {/* Sketchy page layout blocks */}
      <rect x="24" y="49" width="32" height="31" rx="4" fill="var(--accent-yellow)" fillOpacity="0.6" stroke="var(--sketch-ink)" strokeWidth="1.6" />
      <path d="M64 53H94M64 62H89M64 71H82" stroke="var(--sketch-ink)" strokeWidth="1.8" strokeLinecap="round" />
      {/* Tiny corner sparkle */}
      <path
        d="M115 10L116.5 15L121.5 16.5L116.5 18L115 23L113.5 18L108.5 16.5L113.5 15Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-inked globe wrapped with dashed VPN routing ring */
export function SketchCompassGlobe({ className = 'w-24 h-24', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 112 108"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Dashed orbital VPN path */}
      <ellipse
        cx="56"
        cy="54"
        rx="47"
        ry="18"
        transform="rotate(-18 56 54)"
        stroke="var(--accent-cobalt)"
        strokeWidth="1.9"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      {/* Offset gouache shadow blob */}
      <circle cx="59" cy="56" r="30" fill="var(--accent-green)" opacity="0.22" />
      {/* Globe body */}
      <circle
        cx="56"
        cy="54"
        r="30"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.2"
      />
      {/* Loose continent washes */}
      <path
        d="M36 44C42 36 53 38 56 46C58 51 51 55 48 61C45 66 37 64 35 56Z"
        fill="var(--accent-green)"
        fillOpacity="0.65"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M66 49C72 47 79 52 77 60C75 67 66 67 64 60Z"
        fill="var(--accent-orange)"
        fillOpacity="0.6"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Hand-drawn latitude / longitude arcs */}
      <ellipse cx="56" cy="54" rx="13" ry="30" stroke="var(--sketch-ink)" strokeWidth="1.4" opacity="0.65" />
      <path d="M27 54H85" stroke="var(--sketch-ink)" strokeWidth="1.4" opacity="0.65" />
      <path d="M32 40C47 45 65 45 80 40" stroke="var(--sketch-ink)" strokeWidth="1.3" opacity="0.55" />
      {/* Beacon node riding the VPN tunnel ring */}
      <circle cx="96" cy="39" r="6.5" fill="var(--accent-pink)" stroke="var(--sketch-ink)" strokeWidth="1.8" />
      <circle cx="96" cy="39" r="2.2" fill="var(--sketch-paper)" />
      {/* Little directional ticks */}
      <path d="M16 74L22 71M90 19L95 14M20 26L25 29" stroke="var(--sketch-ink)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn local terminal & MCP plug card */
export function SketchTerminalCard({ className = 'w-28 h-24', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 124 98"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Curving MCP wire tail */}
      <path
        d="M98 62C112 62 117 72 110 80C104 86 96 84 96 76"
        stroke="var(--accent-orange)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Offset yellow backing card */}
      <rect
        x="16"
        y="16"
        width="84"
        height="64"
        rx="7"
        transform="rotate(-4 58 48)"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.8"
      />
      {/* Foreground terminal window */}
      <rect
        x="14"
        y="14"
        width="86"
        height="66"
        rx="7"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
      />
      {/* Header strip */}
      <path d="M14 29H100" stroke="var(--sketch-ink)" strokeWidth="1.8" />
      <circle cx="24" cy="21.5" r="2.4" fill="var(--accent-orange)" stroke="var(--sketch-ink)" strokeWidth="1.1" />
      <circle cx="33" cy="21.5" r="2.4" fill="var(--accent-green)" stroke="var(--sketch-ink)" strokeWidth="1.1" />
      {/* Prompt glyph >_ */}
      <path
        d="M27 44L36 51L27 58"
        stroke="var(--accent-cobalt)"
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M42 58H57" stroke="var(--sketch-ink)" strokeWidth="2.6" strokeLinecap="round" />
      {/* Sketchy output lines */}
      <path d="M27 68H68M75 68H86" stroke="var(--sketch-ink)" strokeWidth="1.7" strokeLinecap="round" opacity="0.65" />
      {/* Tiny corner spark */}
      <path d="M108 18L114 14M109 24L116 23" stroke="var(--sketch-ink)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Tactile hand-drawn padlock for local encrypted vault & privacy */
export function SketchVaultPadlock({ className = 'w-20 h-20', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 96 100"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Tilted mint backing badge */}
      <rect
        x="18"
        y="40"
        width="62"
        height="48"
        rx="10"
        transform="rotate(5 49 64)"
        fill="var(--accent-yellow)"
        opacity="0.72"
      />
      {/* Thick hand-inked shackle */}
      <path
        d="M32 45V30C32 19 40 12 49 12C58 12 66 19 66 30V45"
        stroke="var(--sketch-ink)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M32 45V30C32 19 40 12 49 12C58 12 66 19 66 30V45"
        stroke="var(--sketch-paper)"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      {/* Botanical green lock body */}
      <rect
        x="20"
        y="41"
        width="58"
        height="45"
        rx="9"
        fill="var(--accent-green)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.2"
      />
      {/* Inner cream plate */}
      <rect
        x="27"
        y="48"
        width="44"
        height="31"
        rx="6"
        fill="var(--sketch-paper)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.6"
      />
      {/* Keyhole */}
      <circle cx="49" cy="60" r="5" fill="var(--accent-orange)" stroke="var(--sketch-ink)" strokeWidth="1.7" />
      <path
        d="M47 64L45 73H53L51 64"
        fill="var(--accent-orange)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Hatch lines & sparkle */}
      <path d="M12 29L18 32M10 38L16 39M79 20L83 14M82 26L89 24" stroke="var(--sketch-ink)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Playful sketched cursor arrow with dashed loop-de-loop autopilot trail */
export function SketchCursorTrail({ className = 'w-24 h-20', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 116 84"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Dashed hand-drawn loop trail */}
      <path
        d="M10 68C22 50 38 48 42 58C46 68 32 76 28 63C23 48 45 34 64 38"
        stroke="var(--sketch-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 4.5"
      />
      {/* Bold tangerine cursor arrow */}
      <path
        d="M66 19L100 37L81 44L74 63Z"
        fill="var(--accent-orange)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Paper highlight crease */}
      <path d="M74 28L91 37" stroke="var(--sketch-paper)" strokeWidth="1.8" strokeLinecap="round" />
      {/* Tiny sparkle burst */}
      <path
        d="M55 12L56.5 17L61.5 18.5L56.5 20L55 25L53.5 20L48.5 18.5L53.5 17Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-cut bookmark ribbon with tiny stitched accent & ochre star */
export function SketchBookmarkRibbon({ className = 'w-16 h-20', ...rest }: SketchProps) {
  return (
    <svg
      viewBox="0 0 76 96"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Offset cobalt back ribbon */}
      <path
        d="M22 14H56V80L39 66L22 80Z"
        fill="var(--accent-cobalt)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.9"
        strokeLinejoin="round"
        transform="rotate(6 39 47)"
      />
      {/* Foreground blossom pink bookmark */}
      <path
        d="M17 12C17 9.8 18.8 8 21 8H53C55.2 8 57 9.8 57 12V79L37 64L17 79Z"
        fill="var(--accent-pink)"
        stroke="var(--sketch-ink)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Dashed hand-stitching */}
      <path
        d="M24 16V66M50 16V66"
        stroke="var(--sketch-paper)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      {/* Center ochre star badge */}
      <path
        d="M37 25L39.8 32L47 32.8L41.6 37.5L43.2 44.5L37 40.8L30.8 44.5L32.4 37.5L27 32.8L34.2 32Z"
        fill="var(--accent-yellow)"
        stroke="var(--sketch-ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Light organic double-pass hand-inked horizontal squiggle divider */
export function SketchSquiggleRule({
  color = 'var(--accent-orange)',
  className = 'w-40 h-4',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 10C18 4 32 15 48 9C64 3 78 14 94 9C110 4 124 15 140 9C154 4 166 13 177 8"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M4 11C19 5 33 16 49 10C65 4 79 15 95 10C111 5 125 16 141 10C155 5 167 14 176 9"
        stroke="var(--sketch-ink)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}


