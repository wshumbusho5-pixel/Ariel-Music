'use client';

interface GuitarChordData {
  name: string;
  symbol: string;
  frets: number[];     // 6 numbers: fret position for each string (0 = open, -1 = muted)
  fingers: number[];   // 6 numbers: which finger to use (0 = open/muted, 1-4 = fingers)
  barres?: Array<{     // Barre chord info
    fret: number;
    fromString: number;
    toString: number;
  }>;
  baseFret?: number;   // Starting fret if not at nut (for higher positions)
}

interface GuitarChordDiagramProps {
  chord: GuitarChordData;
  size?: 'sm' | 'md' | 'lg';
  showFingers?: boolean;
  showName?: boolean;
}

export function GuitarChordDiagram({
  chord,
  size = 'md',
  showFingers = true,
  showName = true
}: GuitarChordDiagramProps) {
  const sizeConfig = {
    sm: { width: 120, height: 150, fretHeight: 25, stringSpacing: 18, fontSize: 10 },
    md: { width: 180, height: 220, fretHeight: 35, stringSpacing: 28, fontSize: 12 },
    lg: { width: 240, height: 290, fretHeight: 45, stringSpacing: 36, fontSize: 14 },
  };

  const config = sizeConfig[size];
  const numStrings = 6;
  const numFrets = 5;
  const baseFret = chord.baseFret || 1;

  const padding = { top: 40, right: 20, bottom: 20, left: 30 };
  const diagramWidth = (numStrings - 1) * config.stringSpacing;
  const diagramHeight = numFrets * config.fretHeight;

  const getStringX = (stringIndex: number) => {
    return padding.left + stringIndex * config.stringSpacing;
  };

  const getFretY = (fretIndex: number) => {
    return padding.top + fretIndex * config.fretHeight;
  };

  const fingerColors = [
    '#999',     // 0 - open/not used
    '#3B82F6',  // 1 - index (blue)
    '#10B981',  // 2 - middle (green)
    '#F59E0B',  // 3 - ring (orange)
    '#EF4444',  // 4 - pinky (red)
  ];

  return (
    <div className="flex flex-col items-center">
      {showName && (
        <div className="mb-2 text-center">
          <div className="font-bold text-lg">{chord.symbol}</div>
          <div className="text-xs text-gray-600">{chord.name}</div>
        </div>
      )}

      <svg
        width={config.width}
        height={config.height}
        className="select-none"
      >
        {/* Base fret indicator (if not at position 1) */}
        {baseFret > 1 && (
          <text
            x={padding.left - 15}
            y={padding.top + config.fretHeight / 2}
            fontSize={config.fontSize}
            fill="#666"
            dominantBaseline="middle"
          >
            {baseFret}fr
          </text>
        )}

        {/* Nut (thick line at top if base fret is 1) */}
        {baseFret === 1 && (
          <line
            x1={padding.left}
            y1={padding.top}
            x2={padding.left + diagramWidth}
            y2={padding.top}
            stroke="#000"
            strokeWidth="4"
          />
        )}

        {/* Frets (horizontal lines) */}
        {Array.from({ length: numFrets + 1 }).map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={padding.left}
            y1={getFretY(i)}
            x2={padding.left + diagramWidth}
            y2={getFretY(i)}
            stroke="#333"
            strokeWidth={i === 0 && baseFret > 1 ? "2" : "1"}
          />
        ))}

        {/* Strings (vertical lines) */}
        {Array.from({ length: numStrings }).map((_, i) => (
          <line
            key={`string-${i}`}
            x1={getStringX(i)}
            y1={padding.top}
            x2={getStringX(i)}
            y2={padding.top + diagramHeight}
            stroke="#333"
            strokeWidth="1.5"
          />
        ))}

        {/* Barre chords */}
        {chord.barres?.map((barre, idx) => {
          const fretY = getFretY(barre.fret - baseFret) + config.fretHeight / 2;
          const startX = getStringX(numStrings - 1 - barre.fromString);
          const endX = getStringX(numStrings - 1 - barre.toString);

          return (
            <g key={`barre-${idx}`}>
              {/* Barre line */}
              <line
                x1={startX}
                y1={fretY}
                x2={endX}
                y2={fretY}
                stroke={fingerColors[1]}
                strokeWidth={config.fontSize * 1.5}
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>
          );
        })}

        {/* Finger positions */}
        {chord.frets.map((fret, stringIndex) => {
          const x = getStringX(numStrings - 1 - stringIndex);

          // Muted string (X)
          if (fret === -1) {
            return (
              <text
                key={`pos-${stringIndex}`}
                x={x}
                y={padding.top - 15}
                fontSize={config.fontSize + 2}
                fill="#666"
                textAnchor="middle"
                dominantBaseline="middle"
                fontWeight="bold"
              >
                ×
              </text>
            );
          }

          // Open string (O)
          if (fret === 0) {
            return (
              <circle
                key={`pos-${stringIndex}`}
                cx={x}
                y={padding.top - 15}
                r={config.fontSize / 2 + 1}
                fill="none"
                stroke="#333"
                strokeWidth="2"
              />
            );
          }

          // Fretted note
          const y = getFretY(fret - baseFret) + config.fretHeight / 2;
          const finger = chord.fingers[stringIndex];

          return (
            <g key={`pos-${stringIndex}`}>
              {/* Finger dot */}
              <circle
                cx={x}
                cy={y}
                r={config.fontSize * 0.8}
                fill={showFingers ? fingerColors[finger] : '#333'}
              />
              {/* Finger number */}
              {showFingers && finger > 0 && (
                <text
                  x={x}
                  y={y}
                  fontSize={config.fontSize - 2}
                  fill="white"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontWeight="bold"
                >
                  {finger}
                </text>
              )}
            </g>
          );
        })}

        {/* String names (optional) */}
        {Array.from({ length: numStrings }).map((_, i) => {
          const stringNames = ['E', 'A', 'D', 'G', 'B', 'e'];
          return (
            <text
              key={`string-name-${i}`}
              x={getStringX(i)}
              y={padding.top + diagramHeight + 15}
              fontSize={config.fontSize - 2}
              fill="#666"
              textAnchor="middle"
            >
              {stringNames[numStrings - 1 - i]}
            </text>
          );
        })}
      </svg>

      {/* Finger legend */}
      {showFingers && (
        <div className="mt-2 flex gap-3 text-xs">
          {[1, 2, 3, 4].map(finger => (
            <div key={finger} className="flex items-center gap-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: fingerColors[finger] }}
              />
              <span className="text-gray-600">
                {['Index', 'Middle', 'Ring', 'Pinky'][finger - 1]}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Example chords data
export const GUITAR_CHORDS: Record<string, GuitarChordData> = {
  'C': {
    name: 'C Major',
    symbol: 'C',
    frets: [-1, 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
  },
  'G': {
    name: 'G Major',
    symbol: 'G',
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
  },
  'D': {
    name: 'D Major',
    symbol: 'D',
    frets: [-1, -1, 0, 2, 3, 2],
    fingers: [0, 0, 0, 1, 3, 2],
  },
  'Em': {
    name: 'E Minor',
    symbol: 'Em',
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
  },
  'Am': {
    name: 'A Minor',
    symbol: 'Am',
    frets: [-1, 0, 2, 2, 1, 0],
    fingers: [0, 0, 2, 3, 1, 0],
  },
  'F': {
    name: 'F Major (Barre)',
    symbol: 'F',
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    barres: [{ fret: 1, fromString: 0, toString: 5 }],
  },
};
