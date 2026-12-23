import React, { useId } from 'react';

/**
 * Custom chunky 3D-extruded "Pixel Gamer" display wordmark renderer
 * faithfully modeled on the user's uploaded reference ("PIXEL GAMER — Game Display Font"):
 * - 7-row chunky stepped block-pixel alphabet (A-Z, 0-9, &, ♥) with crisp inner cutouts
 * - Seamless two-tone glossy cream/gold pixel fill (no hairline seams between cells)
 * - Thick dark chocolate-espresso outline (#3B2224)
 * - Stepped 3D bottom-right block extrusion shadow
 */

const PIXEL_GAMER_GLYPHS: Record<string, string[]> = {
  A: [
    '.###.',
    '#####',
    '##.##',
    '#####',
    '#####',
    '##.##',
    '##.##',
  ],
  B: [
    '####.',
    '#####',
    '##.##',
    '####.',
    '##.##',
    '#####',
    '####.',
  ],
  C: [
    '.####',
    '#####',
    '##...',
    '##...',
    '##...',
    '#####',
    '.####',
  ],
  D: [
    '####.',
    '#####',
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '####.',
  ],
  E: [
    '.####',
    '#####',
    '##...',
    '####.',
    '##...',
    '#####',
    '.####',
  ],
  F: [
    '.####',
    '#####',
    '##...',
    '####.',
    '##...',
    '##...',
    '##...',
  ],
  G: [
    '.####',
    '#####',
    '##...',
    '##.##',
    '##.##',
    '#####',
    '.####',
  ],
  H: [
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '##.##',
    '##.##',
    '##.##',
  ],
  I: [
    '###',
    '###',
    '###',
    '###',
    '###',
    '###',
    '###',
  ],
  J: [
    '..###',
    '..###',
    '..###',
    '..###',
    '##.##',
    '#####',
    '.###.',
  ],
  K: [
    '##.##',
    '##.##',
    '####.',
    '###..',
    '####.',
    '##.##',
    '##.##',
  ],
  L: [
    '##...',
    '##...',
    '##...',
    '##...',
    '##...',
    '#####',
    '.####',
  ],
  M: [
    '##..##',
    '######',
    '######',
    '##..##',
    '##..##',
    '##..##',
    '##..##',
  ],
  N: [
    '##..##',
    '###.##',
    '######',
    '######',
    '##.###',
    '##..##',
    '##..##',
  ],
  O: [
    '.###.',
    '#####',
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '.###.',
  ],
  P: [
    '####.',
    '#####',
    '##.##',
    '####.',
    '##...',
    '##...',
    '##...',
  ],
  Q: [
    '.###.',
    '#####',
    '##.##',
    '##.##',
    '#####',
    '.####',
    '...##',
  ],
  R: [
    '####.',
    '#####',
    '##.##',
    '####.',
    '#####',
    '##.##',
    '##.##',
  ],
  S: [
    '.####',
    '#####',
    '##...',
    '.###.',
    '...##',
    '#####',
    '####.',
  ],
  T: [
    '#####',
    '#####',
    '.###.',
    '.###.',
    '.###.',
    '.###.',
    '.###.',
  ],
  U: [
    '##.##',
    '##.##',
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '.###.',
  ],
  V: [
    '##.##',
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '.###.',
    '..#..',
  ],
  W: [
    '##..##',
    '##..##',
    '##..##',
    '######',
    '######',
    '######',
    '.####.',
  ],
  X: [
    '##.##',
    '##.##',
    '#####',
    '.###.',
    '#####',
    '##.##',
    '##.##',
  ],
  Y: [
    '##.##',
    '##.##',
    '#####',
    '.###.',
    '.###.',
    '.###.',
    '.###.',
  ],
  Z: [
    '#####',
    '#####',
    '...##',
    '..##.',
    '.##..',
    '#####',
    '#####',
  ],
  '&': [
    '.###.',
    '##.##',
    '.###.',
    '####.',
    '##.##',
    '#####',
    '.####',
  ],
  '♥': [
    '.....',
    '.#.#.',
    '#####',
    '#####',
    '.###.',
    '..#..',
    '.....',
  ],
  '0': [
    '.###.',
    '#####',
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '.###.',
  ],
  '1': [
    '.##',
    '###',
    '.##',
    '.##',
    '.##',
    '.##',
    '###',
  ],
  '2': [
    '####.',
    '#####',
    '...##',
    '.###.',
    '##...',
    '#####',
    '#####',
  ],
  '3': [
    '####.',
    '#####',
    '...##',
    '.###.',
    '...##',
    '#####',
    '####.',
  ],
  '4': [
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '#####',
    '...##',
    '...##',
  ],
  '5': [
    '#####',
    '#####',
    '##...',
    '####.',
    '...##',
    '#####',
    '####.',
  ],
  '6': [
    '.####',
    '##...',
    '####.',
    '#####',
    '##.##',
    '#####',
    '.###.',
  ],
  '7': [
    '#####',
    '#####',
    '...##',
    '..##.',
    '..##.',
    '..##.',
    '..##.',
  ],
  '8': [
    '.###.',
    '#####',
    '##.##',
    '.###.',
    '##.##',
    '#####',
    '.###.',
  ],
  '9': [
    '.###.',
    '#####',
    '##.##',
    '#####',
    '...##',
    '#####',
    '####.',
  ],
  '.': [
    '..',
    '..',
    '..',
    '..',
    '..',
    '##',
    '##',
  ],
  '-': [
    '...',
    '...',
    '...',
    '###',
    '###',
    '...',
    '...',
  ],
  ' ': [
    '..',
    '..',
    '..',
    '..',
    '..',
    '..',
    '..',
  ],
};

export interface PixelGamerTextProps {
  lines: string[];
  className?: string;
  palette?: 'cream-gold' | 'sage-ivory' | 'warm-peach';
  accentAmpersand?: boolean;
  align?: 'center' | 'left';
  ariaLabel?: string;
}

const PALETTES = {
  'cream-gold': {
    top: '#FFF7DF',
    bottom: '#ECD193',
    outline: '#3A2123',
    extrude: '#2B1719',
    accentTop: '#FF8A7A',
    accentBottom: '#E04842',
  },
  'sage-ivory': {
    top: '#F7F8E8',
    bottom: '#D7E0BE',
    outline: '#3B2328',
    extrude: '#2A181D',
    accentTop: '#FFD678',
    accentBottom: '#E5A83A',
  },
  'warm-peach': {
    top: '#FFF5DB',
    bottom: '#F3CFA0',
    outline: '#563122',
    extrude: '#3D2016',
    accentTop: '#FF7D70',
    accentBottom: '#D9433B',
  },
};

interface GlyphPlacement {
  char: string;
  x: number;
  y: number;
  grid: string[];
  isAccent: boolean;
}

export const PixelGamerText: React.FC<PixelGamerTextProps> = ({
  lines,
  className = '',
  palette = 'cream-gold',
  accentAmpersand = true,
  align = 'center',
  ariaLabel,
}) => {
  const uid = useId().replace(/:/g, '');
  const colors = PALETTES[palette];

  const unit = 10;
  const charGap = 1.1; // clean breathing room between chunky letters
  const lineGap = 1.9;
  const glyphHeight = 7;
  const padX = 2.4;
  const padTop = 1.8;
  const padBottom = 3.2;

  const measuredLines = lines.map((rawLine) => {
    const chars = Array.from(rawLine.toUpperCase());
    let width = 0;
    const items: { char: string; grid: string[]; w: number }[] = [];
    chars.forEach((ch, idx) => {
      const grid = PIXEL_GAMER_GLYPHS[ch] ?? PIXEL_GAMER_GLYPHS[' '];
      const w = grid[0]?.length ?? 2;
      items.push({ char: ch, grid, w });
      width += w + (idx < chars.length - 1 ? charGap : 0);
    });
    return { items, width };
  });

  const maxLineWidth = Math.max(...measuredLines.map((l) => l.width), 1);
  const totalGridW = maxLineWidth + padX * 2;
  const totalGridH =
    padTop +
    measuredLines.length * glyphHeight +
    Math.max(0, measuredLines.length - 1) * lineGap +
    padBottom;

  const placements: GlyphPlacement[] = [];
  measuredLines.forEach((line, lineIdx) => {
    const startX =
      align === 'center' ? padX + (maxLineWidth - line.width) / 2 : padX;
    let cursorX = startX;
    const cursorY = padTop + lineIdx * (glyphHeight + lineGap);

    line.items.forEach((item) => {
      placements.push({
        char: item.char,
        x: cursorX,
        y: cursorY,
        grid: item.grid,
        isAccent: accentAmpersand && (item.char === '&' || item.char === '♥'),
      });
      cursorX += item.w + charGap;
    });
  });

  const renderCells = (
    offsetX: number,
    offsetY: number,
    fillResolver: (p: GlyphPlacement, row: number) => string,
    extraScale = 0
  ) =>
    placements.map((p, pi) =>
      p.grid.map((rowStr, r) =>
        Array.from(rowStr).map((cell, c) => {
          if (cell !== '#') return null;
          const overlap = extraScale > 0 ? 0.4 : 0.85;
          const x = (p.x + c) * unit + offsetX - extraScale;
          const y = (p.y + r) * unit + offsetY - extraScale;
          const size = unit + overlap + extraScale * 2;
          return (
            <rect
              key={`${pi}-${r}-${c}`}
              x={x}
              y={y}
              width={size}
              height={size}
              rx={extraScale > 0 ? 3.2 : 0}
              fill={fillResolver(p, r)}
            />
          );
        })
      )
    );

  const extrudeSteps = [
    { dx: 7.5, dy: 10 },
    { dx: 5.5, dy: 7.5 },
    { dx: 3.5, dy: 5 },
    { dx: 1.5, dy: 2.5 },
  ];

  return (
    <svg
      viewBox={`0 0 ${totalGridW * unit} ${totalGridH * unit}`}
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label={ariaLabel ?? lines.join(' ')}
    >
      <defs>
        <filter id={`drop-${uid}`} x="-12%" y="-12%" width="130%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#091319" floodOpacity="0.55" />
        </filter>
      </defs>

      <g filter={`url(#drop-${uid})`}>
        {/* Layer 1: Chunky 3D Stepped Extrusion Shadow */}
        {extrudeSteps.map((st, idx) => (
          <g key={idx}>
            {renderCells(st.dx, st.dy, () => colors.extrude, 4.2)}
          </g>
        ))}

        {/* Layer 2: Thick Chunky Dark Outline wrapping every letter */}
        <g>{renderCells(0, 0, () => colors.outline, 4.2)}</g>

        {/* Layer 3: Seamless Two-Tone Glossy Pixel Fill (top bright ivory, bottom warm gold) */}
        <g>
          {renderCells(0, 0, (p, row) => {
            if (p.isAccent) {
              return row < 4 ? colors.accentTop : colors.accentBottom;
            }
            return row < 4 ? colors.top : colors.bottom;
          })}
        </g>

        {/* Layer 4: Subtle glossy top pixel specular edge */}
        <g opacity="0.5">
          {placements.map((p, pi) =>
            Array.from(p.grid[0] ?? '').map((cell, c) => {
              if (cell !== '#') return null;
              return (
                <rect
                  key={`spec-${pi}-${c}`}
                  x={(p.x + c) * unit}
                  y={p.y * unit}
                  width={unit + 0.5}
                  height={2.6}
                  fill="#FFFFFF"
                />
              );
            })
          )}
        </g>
      </g>
    </svg>
  );
};
