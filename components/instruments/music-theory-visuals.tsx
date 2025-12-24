'use client';

interface MusicTheoryVisualProps {
  type: 'circle-of-fifths' | 'staff-notation-treble' | 'staff-notation-bass' | 'intervals' | 'major-minor-chords';
}

export function MusicTheoryVisual({ type }: MusicTheoryVisualProps) {
  // Circle of Fifths
  if (type === 'circle-of-fifths') {
    return (
      <div className="flex flex-col items-center max-w-4xl">
        <svg width="700" height="750" viewBox="0 0 700 750" className="border rounded-lg bg-gradient-to-br from-purple-50 via-blue-50 to-green-50">
          <text x="350" y="35" fontSize="28" textAnchor="middle" fontWeight="bold">The Circle of Fifths</text>
          <text x="350" y="60" fontSize="14" textAnchor="middle" fill="#666">
            The master map of music theory - shows key relationships and chord progressions
          </text>

          {/* Main Circle */}
          <g transform="translate(350, 400)">
            {/* Outer circle - Major keys */}
            <circle cx="0" cy="0" r="220" fill="none" stroke="#3B82F6" strokeWidth="3" />

            {/* Inner circle - Minor keys */}
            <circle cx="0" cy="0" r="160" fill="none" stroke="#10B981" strokeWidth="3" />

            {/* Center */}
            <circle cx="0" cy="0" r="100" fill="white" stroke="#9333EA" strokeWidth="3" />
            <text x="0" y="-10" fontSize="18" textAnchor="middle" fontWeight="bold">Key</text>
            <text x="0" y="10" fontSize="18" textAnchor="middle" fontWeight="bold">Signatures</text>
            <text x="0" y="35" fontSize="12" textAnchor="middle" fill="#666">& Relationships</text>

            {/* Major keys (outer) */}
            {[
              { key: 'C', sharps: 0, angle: -90, color: '#EF4444' },
              { key: 'G', sharps: 1, angle: -60, color: '#F97316' },
              { key: 'D', sharps: 2, angle: -30, color: '#F59E0B' },
              { key: 'A', sharps: 3, angle: 0, color: '#EAB308' },
              { key: 'E', sharps: 4, angle: 30, color: '#84CC16' },
              { key: 'B', sharps: 5, angle: 60, color: '#22C55E' },
              { key: 'F♯/G♭', sharps: 6, angle: 90, color: '#10B981' },
              { key: 'D♭', flats: 5, angle: 120, color: '#14B8A6' },
              { key: 'A♭', flats: 4, angle: 150, color: '#06B6D4' },
              { key: 'E♭', flats: 3, angle: 180, color: '#0EA5E9' },
              { key: 'B♭', flats: 2, angle: -150, color: '#3B82F6' },
              { key: 'F', flats: 1, angle: -120, color: '#6366F1' },
            ].map((item, i) => {
              const radian = (item.angle * Math.PI) / 180;
              const x = Math.cos(radian) * 190;
              const y = Math.sin(radian) * 190;

              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="28" fill={item.color} stroke="#333" strokeWidth="2" />
                  <text x={x} y={y + 5} fontSize="16" fontWeight="bold" textAnchor="middle" fill="white">
                    {item.key}
                  </text>
                  <text x={x} y={y + 20} fontSize="10" textAnchor="middle" fill="white">
                    {item.sharps !== undefined ? `${item.sharps}♯` : `${item.flats}♭`}
                  </text>
                </g>
              );
            })}

            {/* Minor keys (inner) - relative minors */}
            {[
              { key: 'Am', angle: -90 },
              { key: 'Em', angle: -60 },
              { key: 'Bm', angle: -30 },
              { key: 'F♯m', angle: 0 },
              { key: 'C♯m', angle: 30 },
              { key: 'G♯m', angle: 60 },
              { key: 'D♯m/E♭m', angle: 90 },
              { key: 'B♭m', angle: 120 },
              { key: 'Fm', angle: 150 },
              { key: 'Cm', angle: 180 },
              { key: 'Gm', angle: -150 },
              { key: 'Dm', angle: -120 },
            ].map((item, i) => {
              const radian = (item.angle * Math.PI) / 180;
              const x = Math.cos(radian) * 130;
              const y = Math.sin(radian) * 130;

              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="22" fill="white" stroke="#10B981" strokeWidth="2" />
                  <text x={x} y={y + 5} fontSize="13" fontWeight="bold" textAnchor="middle" fill="#333">
                    {item.key}
                  </text>
                </g>
              );
            })}

            {/* Connecting lines showing fifth relationships */}
            <defs>
              <marker id="arrowfifth" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#9333EA" opacity="0.3" />
              </marker>
            </defs>
          </g>

          {/* Legend */}
          <g transform="translate(50, 650)">
            <rect x="0" y="0" width="600" height="80" fill="white" stroke="#6B7280" strokeWidth="2" rx="8" />

            <circle cx="30" cy="25" r="12" fill="#3B82F6" />
            <text x="50" y="30" fontSize="13" fontWeight="bold">Major Keys</text>

            <circle cx="30" cy="55" r="12" fill="white" stroke="#10B981" strokeWidth="2" />
            <text x="50" y="60" fontSize="13" fontWeight="bold">Minor Keys (relative)</text>

            <text x="250" y="30" fontSize="13" fill="#666">
              <tspan fontWeight="bold">Moving clockwise:</tspan> Add 1 sharp
            </text>
            <text x="250" y="60" fontSize="13" fill="#666">
              <tspan fontWeight="bold">Moving counter-clockwise:</tspan> Add 1 flat
            </text>
          </g>
        </svg>

        <div className="mt-6 max-w-3xl space-y-4">
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <h3 className="font-bold text-purple-900 mb-2">How to Use the Circle of Fifths:</h3>
            <ul className="space-y-1 text-sm text-purple-800">
              <li>• <strong>Find related keys:</strong> Adjacent keys sound good together</li>
              <li>• <strong>Chord progressions:</strong> Move clockwise for bright/happy, counter-clockwise for dark/moody</li>
              <li>• <strong>Key signatures:</strong> See how many sharps or flats each key has</li>
              <li>• <strong>Relative minor:</strong> Inner circle shows the relative minor of each major key</li>
              <li>• <strong>Modulation:</strong> Moving to nearby keys creates smooth key changes</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">💡 Quick Tip:</h3>
            <p className="text-sm text-blue-800">
              The most common chord progression in pop music (I-V-vi-IV) uses chords from the same key.
              Example in C Major: C - G - Am - F. These are all neighbors on the circle!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Treble Clef Staff Notation
  if (type === 'staff-notation-treble') {
    return (
      <div className="flex flex-col items-center max-w-4xl">
        <svg width="800" height="550" viewBox="0 0 800 550" className="border rounded-lg bg-white">
          <text x="400" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">Reading the Treble Clef</text>
          <text x="400" y="60" fontSize="14" textAnchor="middle" fill="#666">
            Also called "G clef" - used for higher-pitched instruments and right hand piano
          </text>

          {/* Staff lines */}
          <g transform="translate(50, 100)">
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="0" y1={i * 30} x2="700" y2={i * 30} stroke="#333" strokeWidth="2" />
            ))}

            {/* Treble clef symbol */}
            <g transform="translate(20, 60)">
              <path
                d="M 0 -30 Q 10 -40 20 -35 Q 25 -30 25 -20 Q 25 0 15 20 Q 10 30 10 45 Q 10 55 18 55 Q 25 55 25 45 L 25 -50 Q 20 -60 10 -60 Q 0 -55 0 -45 Z"
                fill="#9333EA"
                stroke="#6B21A8"
                strokeWidth="2"
              />
              <circle cx="12" cy="58" r="4" fill="#9333EA" />
            </g>

            {/* Notes on lines */}
            <g>
              <text x="100" y="-20" fontSize="18" fontWeight="bold" fill="#3B82F6">Notes on the LINES:</text>

              {[
                { note: 'E', line: 4, x: 140, color: '#EF4444' },
                { note: 'G', line: 3, x: 220, color: '#F59E0B' },
                { note: 'B', line: 2, x: 300, color: '#EAB308' },
                { note: 'D', line: 1, x: 380, color: '#10B981' },
                { note: 'F', line: 0, x: 460, color: '#3B82F6' },
              ].map((item, i) => (
                <g key={i}>
                  <ellipse cx={item.x} cy={item.line * 30} rx="18" ry="13" fill={item.color} stroke="#333" strokeWidth="2" />
                  <text x={item.x} y={item.line * 30 + 5} fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
                    {item.note}
                  </text>
                  <line x1={item.x} y1={item.line * 30 + 40} x2={item.x} y2={item.line * 30 + 55} stroke={item.color} strokeWidth="2" />
                  <text x={item.x} y={item.line * 30 + 70} fontSize="14" fontWeight="bold" fill={item.color} textAnchor="middle">
                    {item.note}
                  </text>
                </g>
              ))}

              {/* Mnemonic */}
              <rect x="120" y="100" width="380" height="35" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" rx="6" />
              <text x="310" y="123" fontSize="15" textAnchor="middle" fontWeight="bold" fill="#1E40AF">
                Every Good Boy Does Fine
              </text>
            </g>
          </g>

          {/* Staff for spaces */}
          <g transform="translate(50, 300)">
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="0" y1={i * 30} x2="700" y2={i * 30} stroke="#333" strokeWidth="2" />
            ))}

            {/* Treble clef */}
            <g transform="translate(20, 60)">
              <path
                d="M 0 -30 Q 10 -40 20 -35 Q 25 -30 25 -20 Q 25 0 15 20 Q 10 30 10 45 Q 10 55 18 55 Q 25 55 25 45 L 25 -50 Q 20 -60 10 -60 Q 0 -55 0 -45 Z"
                fill="#10B981"
                stroke="#065F46"
                strokeWidth="2"
              />
              <circle cx="12" cy="58" r="4" fill="#10B981" />
            </g>

            {/* Notes in spaces */}
            <g>
              <text x="100" y="-20" fontSize="18" fontWeight="bold" fill="#10B981">Notes in the SPACES:</text>

              {[
                { note: 'F', space: 3.5, x: 140, color: '#EF4444' },
                { note: 'A', space: 2.5, x: 240, color: '#F59E0B' },
                { note: 'C', space: 1.5, x: 340, color: '#EAB308' },
                { note: 'E', space: 0.5, x: 440, color: '#10B981' },
              ].map((item, i) => (
                <g key={i}>
                  <ellipse cx={item.x} cy={item.space * 30} rx="18" ry="13" fill={item.color} stroke="#333" strokeWidth="2" />
                  <text x={item.x} y={item.space * 30 + 5} fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
                    {item.note}
                  </text>
                  <line x1={item.x} y1={item.space * 30 + 40} x2={item.x} y2={item.space * 30 + 55} stroke={item.color} strokeWidth="2" />
                  <text x={item.x} y={item.space * 30 + 70} fontSize="14" fontWeight="bold" fill={item.color} textAnchor="middle">
                    {item.note}
                  </text>
                </g>
              ))}

              {/* Mnemonic */}
              <rect x="120" y="100" width="360" height="35" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" rx="6" />
              <text x="300" y="123" fontSize="18" textAnchor="middle" fontWeight="bold" fill="#065F46">
                F - A - C - E
              </text>
            </g>
          </g>
        </svg>

        <div className="mt-6 max-w-3xl space-y-4">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">Memory Tricks:</h3>
            <ul className="space-y-1 text-sm text-blue-800">
              <li>• <strong>Lines (E-G-B-D-F):</strong> "Every Good Boy Does Fine" or "Elephants Go Bouncing Down Freeways"</li>
              <li>• <strong>Spaces (F-A-C-E):</strong> Literally spells "FACE" - easy to remember!</li>
              <li>• The treble clef symbol curls around the G line (2nd from bottom)</li>
            </ul>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <h3 className="font-bold text-green-900 mb-2">Where is Treble Clef Used?</h3>
            <ul className="space-y-1 text-sm text-green-800">
              <li>• Piano: right hand (usually)</li>
              <li>• Guitar music (sounds one octave lower than written)</li>
              <li>• Violin, flute, trumpet, and most higher-pitched instruments</li>
              <li>• Vocals: soprano and alto</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Bass Clef Staff Notation
  if (type === 'staff-notation-bass') {
    return (
      <div className="flex flex-col items-center max-w-4xl">
        <svg width="800" height="550" viewBox="0 0 800 550" className="border rounded-lg bg-white">
          <text x="400" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">Reading the Bass Clef</text>
          <text x="400" y="60" fontSize="14" textAnchor="middle" fill="#666">
            Also called "F clef" - used for lower-pitched instruments and left hand piano
          </text>

          {/* Staff lines */}
          <g transform="translate(50, 100)">
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="0" y1={i * 30} x2="700" y2={i * 30} stroke="#333" strokeWidth="2" />
            ))}

            {/* Bass clef symbol */}
            <g transform="translate(15, 30)">
              <circle cx="15" cy="0" r="8" fill="#E11D48" />
              <path
                d="M 15 0 Q 5 5 5 15 Q 5 25 15 30 Q 25 32 30 25"
                fill="none"
                stroke="#E11D48"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="30" cy="15" r="3" fill="#E11D48" />
              <circle cx="30" cy="30" r="3" fill="#E11D48" />
            </g>

            {/* Notes on lines */}
            <g>
              <text x="100" y="-20" fontSize="18" fontWeight="bold" fill="#E11D48">Notes on the LINES:</text>

              {[
                { note: 'G', line: 4, x: 140, color: '#EF4444' },
                { note: 'B', line: 3, x: 220, color: '#F59E0B' },
                { note: 'D', line: 2, x: 300, color: '#EAB308' },
                { note: 'F', line: 1, x: 380, color: '#10B981' },
                { note: 'A', line: 0, x: 460, color: '#3B82F6' },
              ].map((item, i) => (
                <g key={i}>
                  <ellipse cx={item.x} cy={item.line * 30} rx="18" ry="13" fill={item.color} stroke="#333" strokeWidth="2" />
                  <text x={item.x} y={item.line * 30 + 5} fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
                    {item.note}
                  </text>
                  <line x1={item.x} y1={item.line * 30 + 40} x2={item.x} y2={item.line * 30 + 55} stroke={item.color} strokeWidth="2" />
                  <text x={item.x} y={item.line * 30 + 70} fontSize="14" fontWeight="bold" fill={item.color} textAnchor="middle">
                    {item.note}
                  </text>
                </g>
              ))}

              {/* Mnemonic */}
              <rect x="120" y="100" width="380" height="35" fill="#FEE2E2" stroke="#E11D48" strokeWidth="2" rx="6" />
              <text x="310" y="123" fontSize="15" textAnchor="middle" fontWeight="bold" fill="#991B1B">
                Good Boys Do Fine Always
              </text>
            </g>
          </g>

          {/* Staff for spaces */}
          <g transform="translate(50, 300)">
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="0" y1={i * 30} x2="700" y2={i * 30} stroke="#333" strokeWidth="2" />
            ))}

            {/* Bass clef */}
            <g transform="translate(15, 30)">
              <circle cx="15" cy="0" r="8" fill="#9333EA" />
              <path
                d="M 15 0 Q 5 5 5 15 Q 5 25 15 30 Q 25 32 30 25"
                fill="none"
                stroke="#9333EA"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="30" cy="15" r="3" fill="#9333EA" />
              <circle cx="30" cy="30" r="3" fill="#9333EA" />
            </g>

            {/* Notes in spaces */}
            <g>
              <text x="100" y="-20" fontSize="18" fontWeight="bold" fill="#9333EA">Notes in the SPACES:</text>

              {[
                { note: 'A', space: 3.5, x: 140, color: '#EF4444' },
                { note: 'C', space: 2.5, x: 240, color: '#F59E0B' },
                { note: 'E', space: 1.5, x: 340, color: '#EAB308' },
                { note: 'G', space: 0.5, x: 440, color: '#10B981' },
              ].map((item, i) => (
                <g key={i}>
                  <ellipse cx={item.x} cy={item.space * 30} rx="18" ry="13" fill={item.color} stroke="#333" strokeWidth="2" />
                  <text x={item.x} y={item.space * 30 + 5} fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
                    {item.note}
                  </text>
                  <line x1={item.x} y1={item.space * 30 + 40} x2={item.x} y2={item.space * 30 + 55} stroke={item.color} strokeWidth="2" />
                  <text x={item.x} y={item.space * 30 + 70} fontSize="14" fontWeight="bold" fill={item.color} textAnchor="middle">
                    {item.note}
                  </text>
                </g>
              ))}

              {/* Mnemonic */}
              <rect x="120" y="100" width="360" height="35" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" rx="6" />
              <text x="300" y="123" fontSize="15" textAnchor="middle" fontWeight="bold" fill="#6B21A8">
                All Cows Eat Grass
              </text>
            </g>
          </g>
        </svg>

        <div className="mt-6 max-w-3xl space-y-4">
          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <h3 className="font-bold text-red-900 mb-2">Memory Tricks:</h3>
            <ul className="space-y-1 text-sm text-red-800">
              <li>• <strong>Lines (G-B-D-F-A):</strong> "Good Boys Do Fine Always" or "Great Big Dogs Fight Animals"</li>
              <li>• <strong>Spaces (A-C-E-G):</strong> "All Cows Eat Grass" or "All Cars Eat Gas"</li>
              <li>• The two dots of the bass clef surround the F line (2nd from top)</li>
            </ul>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <h3 className="font-bold text-purple-900 mb-2">Where is Bass Clef Used?</h3>
            <ul className="space-y-1 text-sm text-purple-800">
              <li>• Piano: left hand (usually)</li>
              <li>• Bass guitar, double bass, tuba, trombone</li>
              <li>• Cello (lower register)</li>
              <li>• Vocals: bass and baritone</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Musical Intervals
  if (type === 'intervals') {
    return (
      <div className="flex flex-col items-center max-w-4xl">
        <svg width="750" height="650" viewBox="0 0 750 650" className="border rounded-lg bg-gradient-to-b from-yellow-50 to-white">
          <text x="375" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">Musical Intervals</text>
          <text x="375" y="60" fontSize="14" textAnchor="middle" fill="#666">
            The distance between two notes - the building blocks of melody and harmony
          </text>

          {/* Interval examples on piano keyboard visual */}
          <g transform="translate(75, 90)">
            {/* Reference note C */}
            <rect x="0" y="0" width="40" height="120" fill="#3B82F6" stroke="#1E40AF" strokeWidth="2" rx="4" />
            <text x="20" y="145" fontSize="14" fontWeight="bold" textAnchor="middle">C</text>
            <text x="20" y="165" fontSize="11" fill="#666" textAnchor="middle">(Root)</text>

            {/* Intervals */}
            {[
              { name: 'Unison', semitones: 0, x: 0, color: '#3B82F6', example: 'Same note' },
              { name: 'Minor 2nd', semitones: 1, x: 50, color: '#8B5CF6', example: 'Jaws theme' },
              { name: 'Major 2nd', semitones: 2, x: 100, color: '#A855F7', example: 'Happy Birthday' },
              { name: 'Minor 3rd', semitones: 3, x: 150, color: '#C084FC', example: 'Greensleeves' },
              { name: 'Major 3rd', semitones: 4, x: 200, color: '#D8B4FE', example: 'When the Saints' },
              { name: 'Perfect 4th', semitones: 5, x: 250, color: '#10B981', example: 'Here Comes Bride' },
              { name: 'Tritone', semitones: 6, x: 300, color: '#F59E0B', example: 'Simpsons theme' },
              { name: 'Perfect 5th', semitones: 7, x: 350, color: '#14B8A6', example: 'Twinkle Twinkle' },
              { name: 'Minor 6th', semitones: 8, x: 400, color: '#06B6D4', example: 'Love Story' },
              { name: 'Major 6th', semitones: 9, x: 450, color: '#0EA5E9', example: 'My Bonnie' },
              { name: 'Minor 7th', semitones: 10, x: 500, color: '#3B82F6', example: 'Star Trek' },
              { name: 'Major 7th', semitones: 11, x: 550, color: '#6366F1', example: 'Take On Me' },
            ].map((interval, i) => {
              if (i === 0) return null; // Skip unison, already shown
              const y = Math.floor(i / 6) * 200;
              const localX = (i % 6) * 110;

              return (
                <g key={i} transform={`translate(${localX}, ${y})`}>
                  <rect x="0" y="0" width="100" height="160" fill={interval.color} opacity="0.2" stroke={interval.color} strokeWidth="2" rx="8" />
                  <text x="50" y="25" fontSize="13" fontWeight="bold" textAnchor="middle">{interval.name}</text>
                  <text x="50" y="45" fontSize="11" textAnchor="middle" fill="#666">{interval.semitones} semitones</text>

                  {/* Visual representation */}
                  <circle cx="30" cy="75" r="12" fill={interval.color} />
                  <circle cx="70" cy="75" r="12" fill={interval.color} />
                  <line x1="42" y1="75" x2="58" y2="75" stroke={interval.color} strokeWidth="2" />

                  <text x="50" y="110" fontSize="10" textAnchor="middle" fill="#666">Example:</text>
                  <text x="50" y="125" fontSize="10" textAnchor="middle" fill="#666" fontStyle="italic">{interval.example}</text>
                </g>
              );
            })}
          </g>

          {/* Quality descriptions */}
          <g transform="translate(50, 550)">
            <rect x="0" y="0" width="650" height="80" fill="#F9FAFB" stroke="#6B7280" strokeWidth="2" rx="8" />

            <text x="325" y="25" fontSize="15" fontWeight="bold" textAnchor="middle">Interval Qualities:</text>

            <g transform="translate(20, 35)">
              <text x="0" y="0" fontSize="12" fill="#333">
                <tspan x="0" dy="0">• <tspan fontWeight="bold">Perfect (P):</tspan> Unison, 4th, 5th, Octave - sound stable and consonant</tspan>
                <tspan x="0" dy="18">• <tspan fontWeight="bold">Major/Minor (M/m):</tspan> 2nd, 3rd, 6th, 7th - differ by one semitone</tspan>
                <tspan x="0" dy="18">• <tspan fontWeight="bold">Tritone:</tspan> Augmented 4th/Diminished 5th - sounds tense, unstable</tspan>
              </text>
            </g>
          </g>
        </svg>

        <div className="mt-6 max-w-3xl space-y-4">
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
            <h3 className="font-bold text-yellow-900 mb-2">Why Learn Intervals?</h3>
            <ul className="space-y-1 text-sm text-yellow-800">
              <li>• <strong>Ear training:</strong> Recognize songs and melodies by ear</li>
              <li>• <strong>Improvisation:</strong> Know which notes will sound good together</li>
              <li>• <strong>Chord construction:</strong> All chords are built from intervals</li>
              <li>• <strong>Transposition:</strong> Move songs to different keys easily</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">💡 Practice Tip:</h3>
            <p className="text-sm text-blue-800">
              Learn to identify intervals by associating them with famous songs. Sing the first two notes
              of "Twinkle Twinkle Little Star" - that's a perfect fifth! This makes ear training much easier.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Major vs Minor Chords Visual
  if (type === 'major-minor-chords') {
    return (
      <div className="flex flex-col items-center max-w-3xl">
        <svg width="700" height="600" viewBox="0 0 700 600" className="border rounded-lg bg-white">
          <text x="350" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">Major vs Minor Chords</text>
          <text x="350" y="60" fontSize="14" textAnchor="middle" fill="#666">
            Understanding the emotional difference
          </text>

          {/* Major Chord */}
          <g transform="translate(100, 100)">
            <rect x="0" y="0" width="220" height="380" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" rx="12" />

            <text x="110" y="40" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#F59E0B">MAJOR Chord</text>
            <text x="110" y="65" fontSize="14" textAnchor="middle" fill="#B45309">Happy, Bright, Stable</text>

            {/* Piano keys visualization */}
            <g transform="translate(30, 90)">
              {/* White keys */}
              {[
                { note: 'C', x: 0, highlight: true, label: 'Root' },
                { note: 'D', x: 30, highlight: false },
                { note: 'E', x: 60, highlight: true, label: '3rd\n(Major)' },
                { note: 'F', x: 90, highlight: false },
                { note: 'G', x: 120, highlight: true, label: '5th' },
              ].map((key, i) => (
                <g key={i}>
                  <rect
                    x={key.x}
                    y="0"
                    width="28"
                    height="100"
                    fill={key.highlight ? '#F59E0B' : 'white'}
                    stroke="#333"
                    strokeWidth="2"
                    rx="3"
                  />
                  <text
                    x={key.x + 14}
                    y="115"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {key.note}
                  </text>
                  {key.label && (
                    <text
                      x={key.x + 14}
                      y="135"
                      fontSize="10"
                      textAnchor="middle"
                      fill="#B45309"
                    >
                      {key.label}
                    </text>
                  )}
                </g>
              ))}
            </g>

            {/* Interval structure */}
            <g transform="translate(20, 250)">
              <text x="90" y="0" fontSize="14" fontWeight="bold" textAnchor="middle">Interval Structure:</text>
              <rect x="10" y="10" width="160" height="90" fill="white" stroke="#F59E0B" strokeWidth="2" rx="6" />

              <text x="90" y="35" fontSize="13" textAnchor="middle">Root → Major 3rd: <tspan fontWeight="bold">4 semitones</tspan></text>
              <text x="90" y="60" fontSize="13" textAnchor="middle">Major 3rd → 5th: <tspan fontWeight="bold">3 semitones</tspan></text>
              <text x="90" y="85" fontSize="12" fill="#B45309" textAnchor="middle" fontWeight="bold">Pattern: 4-3</text>
            </g>
          </g>

          {/* Minor Chord */}
          <g transform="translate(380, 100)">
            <rect x="0" y="0" width="220" height="380" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="3" rx="12" />

            <text x="110" y="40" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#3B82F6">MINOR Chord</text>
            <text x="110" y="65" fontSize="14" textAnchor="middle" fill="#1E40AF">Sad, Dark, Emotional</text>

            {/* Piano keys visualization */}
            <g transform="translate(30, 90)">
              {/* White keys */}
              {[
                { note: 'C', x: 0, highlight: true, label: 'Root' },
                { note: 'D', x: 30, highlight: false },
                { note: 'E♭', x: 60, highlight: true, label: '3rd\n(Minor)', flat: true },
                { note: 'F', x: 90, highlight: false },
                { note: 'G', x: 120, highlight: true, label: '5th' },
              ].map((key, i) => (
                <g key={i}>
                  <rect
                    x={key.x}
                    y="0"
                    width="28"
                    height="100"
                    fill={key.highlight ? '#3B82F6' : 'white'}
                    stroke="#333"
                    strokeWidth="2"
                    rx="3"
                  />
                  <text
                    x={key.x + 14}
                    y="115"
                    fontSize="12"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {key.note}
                  </text>
                  {key.label && (
                    <text
                      x={key.x + 14}
                      y="135"
                      fontSize="10"
                      textAnchor="middle"
                      fill="#1E40AF"
                    >
                      {key.label}
                    </text>
                  )}
                </g>
              ))}
            </g>

            {/* Interval structure */}
            <g transform="translate(20, 250)">
              <text x="90" y="0" fontSize="14" fontWeight="bold" textAnchor="middle">Interval Structure:</text>
              <rect x="10" y="10" width="160" height="90" fill="white" stroke="#3B82F6" strokeWidth="2" rx="6" />

              <text x="90" y="35" fontSize="13" textAnchor="middle">Root → Minor 3rd: <tspan fontWeight="bold">3 semitones</tspan></text>
              <text x="90" y="60" fontSize="13" textAnchor="middle">Minor 3rd → 5th: <tspan fontWeight="bold">4 semitones</tspan></text>
              <text x="90" y="85" fontSize="12" fill="#1E40AF" textAnchor="middle" fontWeight="bold">Pattern: 3-4</text>
            </g>
          </g>

          {/* Key difference callout */}
          <g transform="translate(150, 510)">
            <rect x="0" y="0" width="400" height="70" fill="#F3F4F6" stroke="#6B7280" strokeWidth="2" rx="8" />
            <text x="200" y="25" fontSize="16" fontWeight="bold" textAnchor="middle">The Only Difference:</text>
            <text x="200" y="48" fontSize="14" textAnchor="middle" fill="#666">
              The 3rd is lowered by <tspan fontWeight="bold" fill="#EF4444">one semitone (half step)</tspan> in minor chords
            </text>
          </g>
        </svg>

        <div className="mt-6 max-w-2xl space-y-4">
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
            <h3 className="font-bold text-yellow-900 mb-2">🎵 Famous Examples:</h3>
            <ul className="space-y-1 text-sm text-yellow-800">
              <li>• <strong>Major chords:</strong> "Let It Be" (Beatles), "Don't Stop Believin'" (Journey)</li>
              <li>• <strong>Minor chords:</strong> "Stairway to Heaven" (Led Zeppelin), "Mad World" (Gary Jules)</li>
            </ul>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <h3 className="font-bold text-green-900 mb-2">💡 Quick Test:</h3>
            <p className="text-sm text-green-800">
              Play a major chord, then lower just the middle note by one fret/key - instant minor chord!
              This simple change transforms the emotional quality completely.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
