'use client';

import { useState } from 'react';

interface FretboardNote {
  string: number;  // 0-5 (low E to high e)
  fret: number;    // 0-24
  note: string;    // e.g., "A", "C#"
  highlight?: boolean;
}

interface GuitarFretboardProps {
  highlightedNotes?: FretboardNote[];
  interactive?: boolean;
  numFrets?: number;
  onNoteClick?: (note: FretboardNote) => void;
}

export function GuitarFretboard({
  highlightedNotes = [],
  interactive = false,
  numFrets = 12,
  onNoteClick
}: GuitarFretboardProps) {
  const [hoveredNote, setHoveredNote] = useState<{ string: number; fret: number } | null>(null);

  const numStrings = 6;
  const stringNames = ['E', 'A', 'D', 'G', 'B', 'e'];

  // Standard tuning note names
  const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const stringRootNotes = [4, 9, 2, 7, 11, 4]; // E, A, D, G, B, E (indices in noteNames)

  const getNoteAtPosition = (string: number, fret: number): string => {
    const rootNote = stringRootNotes[string];
    const noteIndex = (rootNote + fret) % 12;
    return noteNames[noteIndex];
  };

  const isNoteHighlighted = (string: number, fret: number): boolean => {
    return highlightedNotes.some(n => n.string === string && n.fret === fret);
  };

  const fretWidth = 80;
  const stringSpacing = 40;
  const padding = { top: 60, right: 40, bottom: 40, left: 60 };

  const width = padding.left + numFrets * fretWidth + padding.right;
  const height = padding.top + (numStrings - 1) * stringSpacing + padding.bottom;

  const getFretX = (fret: number) => {
    // Frets get narrower as you go up (realistic spacing)
    const scale = 1 - (fret * 0.02);
    return padding.left + fret * fretWidth * scale;
  };

  const getStringY = (string: number) => {
    return padding.top + string * stringSpacing;
  };

  // Fret markers (dots on 3, 5, 7, 9, 12)
  const fretMarkers = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
  const doubleDotFrets = [12, 24];

  return (
    <div className="overflow-x-auto">
      <svg
        width={width}
        height={height}
        className="select-none"
        style={{ minWidth: '800px' }}
      >
        {/* Background */}
        <rect
          x={padding.left}
          y={padding.top - 20}
          width={getFretX(numFrets) - padding.left}
          height={(numStrings - 1) * stringSpacing + 40}
          fill="#3E2723"
          rx="8"
        />

        {/* Frets (vertical lines) */}
        {Array.from({ length: numFrets + 1 }).map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={getFretX(i)}
            y1={padding.top - 10}
            x2={getFretX(i)}
            y2={padding.top + (numStrings - 1) * stringSpacing + 10}
            stroke={i === 0 ? '#E0E0E0' : '#9E9E9E'}
            strokeWidth={i === 0 ? "4" : "2"}
          />
        ))}

        {/* Strings (horizontal lines) */}
        {Array.from({ length: numStrings }).map((_, i) => {
          const thickness = 1 + (numStrings - i - 1) * 0.5; // Thicker for lower strings
          return (
            <line
              key={`string-${i}`}
              x1={padding.left}
              y1={getStringY(i)}
              x2={getFretX(numFrets)}
              y2={getStringY(i)}
              stroke="#C0C0C0"
              strokeWidth={thickness}
            />
          );
        })}

        {/* Fret markers */}
        {fretMarkers.filter(f => f <= numFrets).map(fret => {
          const x = (getFretX(fret - 1) + getFretX(fret)) / 2;
          const centerY = padding.top + ((numStrings - 1) * stringSpacing) / 2;

          if (doubleDotFrets.includes(fret)) {
            return (
              <g key={`marker-${fret}`}>
                <circle cx={x} cy={centerY - 15} r="6" fill="#FFF" opacity="0.3" />
                <circle cx={x} cy={centerY + 15} r="6" fill="#FFF" opacity="0.3" />
              </g>
            );
          }

          return (
            <circle
              key={`marker-${fret}`}
              cx={x}
              cy={centerY}
              r="8"
              fill="#FFF"
              opacity="0.3"
            />
          );
        })}

        {/* String labels */}
        {stringNames.map((name, i) => (
          <text
            key={`string-label-${i}`}
            x={padding.left - 20}
            y={getStringY(i)}
            fontSize="14"
            fill="#FFF"
            dominantBaseline="middle"
            textAnchor="end"
            fontWeight="bold"
          >
            {name}
          </text>
        ))}

        {/* Fret numbers */}
        {Array.from({ length: numFrets }).map((_, i) => {
          const fretNum = i + 1;
          const x = (getFretX(i) + getFretX(i + 1)) / 2;
          return (
            <text
              key={`fret-num-${i}`}
              x={x}
              y={padding.top - 30}
              fontSize="12"
              fill="#999"
              textAnchor="middle"
            >
              {fretNum}
            </text>
          );
        })}

        {/* Interactive note positions */}
        {interactive && Array.from({ length: numStrings }).map((_, string) =>
          Array.from({ length: numFrets + 1 }).map((_, fret) => {
            const x = fret === 0
              ? (padding.left + getFretX(0)) / 2
              : (getFretX(fret - 1) + getFretX(fret)) / 2;
            const y = getStringY(string);
            const isHovered = hoveredNote?.string === string && hoveredNote?.fret === fret;
            const isHighlighted = isNoteHighlighted(string, fret);

            return (
              <circle
                key={`note-${string}-${fret}`}
                cx={x}
                cy={y}
                r={isHovered ? "12" : "10"}
                fill={isHighlighted ? '#10B981' : isHovered ? '#3B82F6' : 'transparent'}
                opacity={isHighlighted ? "0.9" : isHovered ? "0.7" : "0"}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHoveredNote({ string, fret })}
                onMouseLeave={() => setHoveredNote(null)}
                onClick={() => onNoteClick?.({
                  string,
                  fret,
                  note: getNoteAtPosition(string, fret)
                })}
              />
            );
          })
        )}

        {/* Highlighted notes */}
        {highlightedNotes.map((note, idx) => {
          const x = note.fret === 0
            ? (padding.left + getFretX(0)) / 2
            : (getFretX(note.fret - 1) + getFretX(note.fret)) / 2;
          const y = getStringY(note.string);

          return (
            <g key={`highlight-${idx}`}>
              <circle
                cx={x}
                cy={y}
                r="12"
                fill="#10B981"
                opacity="0.9"
              />
              <text
                x={x}
                y={y}
                fontSize="12"
                fill="white"
                textAnchor="middle"
                dominantBaseline="middle"
                fontWeight="bold"
              >
                {note.note}
              </text>
            </g>
          );
        })}

        {/* Hovered note display */}
        {hoveredNote && (
          <g>
            <text
              x={width / 2}
              y={height - 10}
              fontSize="16"
              fill="#333"
              textAnchor="middle"
              fontWeight="bold"
            >
              {stringNames[hoveredNote.string]} - Fret {hoveredNote.fret} - {getNoteAtPosition(hoveredNote.string, hoveredNote.fret)}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
