'use client';

import { useState } from 'react';

interface PianoNote {
  key: number;       // MIDI note number (60 = Middle C)
  note: string;      // e.g., "C4", "D#4"
  highlight?: boolean;
  label?: string;
}

interface PianoKeyboardProps {
  highlightedNotes?: PianoNote[];
  interactive?: boolean;
  startOctave?: number;
  numOctaves?: number;
  onNoteClick?: (note: PianoNote) => void;
  showLabels?: boolean;
}

export function PianoKeyboard({
  highlightedNotes = [],
  interactive = false,
  startOctave = 3,
  numOctaves = 2,
  onNoteClick,
  showLabels = true
}: PianoKeyboardProps) {
  const [hoveredKey, setHoveredKey] = useState<number | null>(null);
  const [pressedKeys, setPressedKeys] = useState<Set<number>>(new Set());

  const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const blackKeyPattern = [1, 1, 0, 1, 1, 1, 0]; // Which white keys have black keys after them

  const whiteKeyWidth = 60;
  const whiteKeyHeight = 200;
  const blackKeyWidth = 36;
  const blackKeyHeight = 130;

  const isBlackKey = (noteIndex: number): boolean => {
    const note = noteIndex % 12;
    return [1, 3, 6, 8, 10].includes(note);
  };

  const getMIDINote = (octave: number, noteIndex: number): number => {
    return (octave + 1) * 12 + noteIndex;
  };

  const getNoteName = (midiNote: number): string => {
    const octave = Math.floor(midiNote / 12) - 1;
    const note = noteNames[midiNote % 12];
    return `${note}${octave}`;
  };

  const isNoteHighlighted = (midiNote: number): boolean => {
    return highlightedNotes.some(n => n.key === midiNote);
  };

  const getHighlightedNote = (midiNote: number): PianoNote | undefined => {
    return highlightedNotes.find(n => n.key === midiNote);
  };

  // Generate all keys for the specified octaves
  const keys: Array<{ midiNote: number; isBlack: boolean; position: number }> = [];
  let whiteKeyPosition = 0;

  for (let octave = startOctave; octave < startOctave + numOctaves; octave++) {
    for (let noteIndex = 0; noteIndex < 12; noteIndex++) {
      const midiNote = getMIDINote(octave, noteIndex);
      const isBlack = isBlackKey(noteIndex);

      if (!isBlack) {
        keys.push({ midiNote, isBlack, position: whiteKeyPosition });
        whiteKeyPosition++;
      } else {
        // Black keys are positioned relative to the previous white key
        keys.push({ midiNote, isBlack, position: whiteKeyPosition - 0.7 });
      }
    }
  }

  const width = whiteKeyPosition * whiteKeyWidth + 40;
  const height = whiteKeyHeight + 100;

  const handleKeyPress = (midiNote: number) => {
    if (!interactive) return;

    setPressedKeys(prev => new Set(prev).add(midiNote));
    setTimeout(() => {
      setPressedKeys(prev => {
        const next = new Set(prev);
        next.delete(midiNote);
        return next;
      });
    }, 200);

    onNoteClick?.({
      key: midiNote,
      note: getNoteName(midiNote)
    });
  };

  return (
    <div className="flex flex-col items-center">
      <svg
        width={width}
        height={height}
        className="select-none"
      >
        {/* White keys */}
        {keys.filter(k => !k.isBlack).map(({ midiNote, position }) => {
          const x = 20 + position * whiteKeyWidth;
          const isHovered = hoveredKey === midiNote;
          const isHighlighted = isNoteHighlighted(midiNote);
          const isPressed = pressedKeys.has(midiNote);
          const highlightedNote = getHighlightedNote(midiNote);

          return (
            <g key={`white-${midiNote}`}>
              {/* Key body */}
              <rect
                x={x}
                y={40}
                width={whiteKeyWidth - 2}
                height={whiteKeyHeight}
                fill={
                  isPressed ? '#BFDBFE' :
                  isHighlighted ? '#10B981' :
                  isHovered ? '#F3F4F6' :
                  'white'
                }
                stroke="#333"
                strokeWidth="2"
                rx="4"
                className={interactive ? 'cursor-pointer transition-colors' : ''}
                onMouseEnter={() => setHoveredKey(midiNote)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => handleKeyPress(midiNote)}
              />

              {/* Note label */}
              {(showLabels || isHighlighted) && (
                <text
                  x={x + whiteKeyWidth / 2}
                  y={40 + whiteKeyHeight - 20}
                  fontSize="14"
                  fill={isHighlighted ? 'white' : '#666'}
                  textAnchor="middle"
                  fontWeight={isHighlighted ? 'bold' : 'normal'}
                  pointerEvents="none"
                >
                  {highlightedNote?.label || getNoteName(midiNote)}
                </text>
              )}
            </g>
          );
        })}

        {/* Black keys (rendered on top) */}
        {keys.filter(k => k.isBlack).map(({ midiNote, position }) => {
          const x = 20 + position * whiteKeyWidth - blackKeyWidth / 2;
          const isHovered = hoveredKey === midiNote;
          const isHighlighted = isNoteHighlighted(midiNote);
          const isPressed = pressedKeys.has(midiNote);
          const highlightedNote = getHighlightedNote(midiNote);

          return (
            <g key={`black-${midiNote}`}>
              {/* Key body */}
              <rect
                x={x}
                y={40}
                width={blackKeyWidth}
                height={blackKeyHeight}
                fill={
                  isPressed ? '#60A5FA' :
                  isHighlighted ? '#059669' :
                  isHovered ? '#4B5563' :
                  '#1F2937'
                }
                stroke="#000"
                strokeWidth="2"
                rx="3"
                className={interactive ? 'cursor-pointer transition-colors' : ''}
                onMouseEnter={() => setHoveredKey(midiNote)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => handleKeyPress(midiNote)}
              />

              {/* Note label */}
              {isHighlighted && (
                <text
                  x={x + blackKeyWidth / 2}
                  y={40 + blackKeyHeight - 15}
                  fontSize="11"
                  fill="white"
                  textAnchor="middle"
                  fontWeight="bold"
                  pointerEvents="none"
                >
                  {highlightedNote?.label || getNoteName(midiNote).replace('#', '♯')}
                </text>
              )}
            </g>
          );
        })}

        {/* Octave labels */}
        {Array.from({ length: numOctaves }).map((_, i) => {
          const octave = startOctave + i;
          const x = 20 + (i * 7) * whiteKeyWidth;
          return (
            <text
              key={`octave-${i}`}
              x={x + 10}
              y={25}
              fontSize="12"
              fill="#999"
            >
              Octave {octave}
            </text>
          );
        })}

        {/* Hovered note display */}
        {hoveredKey !== null && (
          <text
            x={width / 2}
            y={height - 20}
            fontSize="18"
            fill="#333"
            textAnchor="middle"
            fontWeight="bold"
          >
            {getNoteName(hoveredKey).replace('#', '♯')} (MIDI: {hoveredKey})
          </text>
        )}
      </svg>

      {/* Legend */}
      {highlightedNotes.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {highlightedNotes.map((note, idx) => (
            <div key={idx} className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded">
              <div className="w-4 h-4 bg-green-500 rounded" />
              <span className="font-medium">{note.label || note.note}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Helper function to create scale patterns
export function createScale(rootNote: number, intervals: number[]): PianoNote[] {
  return intervals.map((interval, idx) => ({
    key: rootNote + interval,
    note: getNoteName(rootNote + interval),
    label: ['R', '2', '3', '4', '5', '6', '7', '8'][idx]
  }));
}

// Common scales
export const SCALES = {
  majorScale: [0, 2, 4, 5, 7, 9, 11, 12],
  minorScale: [0, 2, 3, 5, 7, 8, 10, 12],
  pentatonicMajor: [0, 2, 4, 7, 9, 12],
  pentatonicMinor: [0, 3, 5, 7, 10, 12],
  blues: [0, 3, 5, 6, 7, 10, 12],
};

// Common chords
export function createChord(rootNote: number, intervals: number[], name?: string): PianoNote[] {
  return intervals.map((interval, idx) => ({
    key: rootNote + interval,
    note: getNoteName(rootNote + interval),
    label: name || undefined
  }));
}

export const CHORD_INTERVALS = {
  major: [0, 4, 7],
  minor: [0, 3, 7],
  diminished: [0, 3, 6],
  augmented: [0, 4, 8],
  major7: [0, 4, 7, 11],
  minor7: [0, 3, 7, 10],
  dominant7: [0, 4, 7, 10],
};

function getNoteName(midiNote: number): string {
  const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const octave = Math.floor(midiNote / 12) - 1;
  const note = noteNames[midiNote % 12];
  return `${note}${octave}`;
}
