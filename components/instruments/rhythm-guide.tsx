'use client';

interface RhythmGuideProps {
  type: 'note-values' | 'time-signatures' | 'counting-basics' | 'rest-values';
}

export function RhythmGuide({ type }: RhythmGuideProps) {
  // Note Values
  if (type === 'note-values') {
    return (
      <div className="flex flex-col items-center max-w-4xl">
        <svg width="700" height="500" viewBox="0 0 700 500" className="border rounded-lg bg-gradient-to-b from-blue-50 to-white">
          <text x="350" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">Note Values & Duration</text>

          {/* Whole Note */}
          <g transform="translate(50, 80)">
            <rect x="0" y="0" width="140" height="90" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" rx="8" />
            <ellipse cx="70" cy="40" rx="18" ry="12" fill="white" stroke="#000" strokeWidth="3" />
            <text x="70" y="70" fontSize="14" fontWeight="bold" textAnchor="middle">Whole Note</text>
            <text x="70" y="85" fontSize="11" fill="#666" textAnchor="middle">4 beats</text>
          </g>

          {/* Half Notes */}
          <g transform="translate(210, 80)">
            <rect x="0" y="0" width="140" height="90" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" rx="8" />
            <g transform="translate(40, 35)">
              <ellipse cx="0" cy="5" rx="16" ry="11" fill="white" stroke="#000" strokeWidth="3" />
              <line x1="14" y1="5" x2="14" y2="-25" stroke="#000" strokeWidth="3" />
            </g>
            <g transform="translate(80, 35)">
              <ellipse cx="0" cy="5" rx="16" ry="11" fill="white" stroke="#000" strokeWidth="3" />
              <line x1="14" y1="5" x2="14" y2="-25" stroke="#000" strokeWidth="3" />
            </g>
            <text x="70" y="70" fontSize="14" fontWeight="bold" textAnchor="middle">Half Notes</text>
            <text x="70" y="85" fontSize="11" fill="#666" textAnchor="middle">2 beats each</text>
          </g>

          {/* Quarter Notes */}
          <g transform="translate(370, 80)">
            <rect x="0" y="0" width="140" height="90" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" rx="8" />
            {[20, 45, 70, 95].map((x, i) => (
              <g key={i} transform={`translate(${x}, 35)`}>
                <ellipse cx="0" cy="5" rx="16" ry="11" fill="#000" stroke="#000" strokeWidth="2" />
                <line x1="14" y1="5" x2="14" y2="-25" stroke="#000" strokeWidth="3" />
              </g>
            ))}
            <text x="70" y="70" fontSize="14" fontWeight="bold" textAnchor="middle">Quarter Notes</text>
            <text x="70" y="85" fontSize="11" fill="#666" textAnchor="middle">1 beat each</text>
          </g>

          {/* Eighth Notes */}
          <g transform="translate(530, 80)">
            <rect x="0" y="0" width="140" height="90" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" rx="8" />
            <g transform="translate(35, 35)">
              {[0, 15, 30, 45, 60, 75].map((x, i) => (
                <g key={i} transform={`translate(${x}, 0)`}>
                  <ellipse cx="0" cy="5" rx="14" ry="9" fill="#000" />
                  <line x1="12" y1="5" x2="12" y2="-25" stroke="#000" strokeWidth="2.5" />
                </g>
              ))}
              {/* Beam connecting them */}
              <rect x="12" y="-25" width="75" height="4" fill="#000" />
            </g>
            <text x="70" y="70" fontSize="14" fontWeight="bold" textAnchor="middle">Eighth Notes</text>
            <text x="70" y="85" fontSize="11" fill="#666" textAnchor="middle">½ beat each</text>
          </g>

          {/* Duration bars showing relative lengths */}
          <g transform="translate(50, 200)">
            <text x="0" y="0" fontSize="16" fontWeight="bold" fill="#333">Visual Duration Comparison:</text>

            {/* Whole note bar */}
            <g transform="translate(0, 25)">
              <rect x="0" y="0" width="600" height="35" fill="#3B82F6" opacity="0.7" rx="4" />
              <text x="10" y="23" fontSize="14" fill="white" fontWeight="bold">Whole Note (4 beats)</text>
            </g>

            {/* Half notes */}
            <g transform="translate(0, 70)">
              <rect x="0" y="0" width="290" height="35" fill="#10B981" opacity="0.7" rx="4" />
              <text x="10" y="23" fontSize="13" fill="white" fontWeight="bold">Half (2 beats)</text>

              <rect x="310" y="0" width="290" height="35" fill="#10B981" opacity="0.7" rx="4" />
              <text x="320" y="23" fontSize="13" fill="white" fontWeight="bold">Half (2 beats)</text>
            </g>

            {/* Quarter notes */}
            <g transform="translate(0, 115)">
              {[0, 1, 2, 3].map((i) => (
                <g key={i}>
                  <rect x={i * 155} y="0" width="140" height="35" fill="#F59E0B" opacity="0.7" rx="4" />
                  <text x={i * 155 + 10} y="23" fontSize="12" fill="white" fontWeight="bold">Quarter (1)</text>
                </g>
              ))}
            </g>

            {/* Eighth notes */}
            <g transform="translate(0, 160)">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <g key={i}>
                  <rect x={i * 73} y="0" width="68" height="35" fill="#EF4444" opacity="0.7" rx="4" />
                  <text x={i * 73 + 5} y="23" fontSize="11" fill="white" fontWeight="bold">8th</text>
                </g>
              ))}
            </g>
          </g>

          {/* Math equation */}
          <g transform="translate(50, 430)">
            <rect x="0" y="0" width="600" height="50" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="8" />
            <text x="300" y="32" fontSize="16" textAnchor="middle" fontWeight="bold">
              1 Whole = 2 Halves = 4 Quarters = 8 Eighths = 16 Sixteenths
            </text>
          </g>
        </svg>

        <div className="mt-6 max-w-2xl bg-green-50 border-l-4 border-green-500 p-4">
          <h3 className="font-bold text-green-900 mb-2">💡 Remember:</h3>
          <p className="text-sm text-green-800">
            In 4/4 time (the most common), one measure = 4 beats. A whole note fills an entire measure,
            while smaller notes divide it up. Practice counting "1-2-3-4" for quarter notes,
            "1-and-2-and-3-and-4-and" for eighth notes.
          </p>
        </div>
      </div>
    );
  }

  // Time Signatures
  if (type === 'time-signatures') {
    return (
      <div className="flex flex-col items-center max-w-3xl">
        <svg width="600" height="550" viewBox="0 0 600 550" className="border rounded-lg bg-white">
          <text x="300" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">Common Time Signatures</text>

          {/* 4/4 Time */}
          <g transform="translate(50, 70)">
            <rect x="0" y="0" width="240" height="140" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" rx="8" />

            {/* Time signature */}
            <text x="30" y="50" fontSize="48" fontWeight="bold" fill="#3B82F6">4</text>
            <line x1="25" y1="55" x2="60" y2="55" stroke="#333" strokeWidth="2" />
            <text x="30" y="95" fontSize="48" fontWeight="bold" fill="#3B82F6">4</text>

            <g transform="translate(80, 20)">
              <text x="0" y="0" fontSize="16" fontWeight="bold">"Common Time"</text>
              <text x="0" y="22" fontSize="13" fill="#666">4 beats per measure</text>
              <text x="0" y="40" fontSize="13" fill="#666">Quarter note = 1 beat</text>
              <text x="0" y="65" fontSize="12" fill="#3B82F6" fontWeight="bold">Count: 1 - 2 - 3 - 4</text>

              {/* Visual beats */}
              <g transform="translate(0, 75)">
                {[1, 2, 3, 4].map((n, i) => (
                  <circle key={i} cx={i * 30} cy="0" r="10" fill="#3B82F6" />
                ))}
              </g>
            </g>
          </g>

          {/* 3/4 Time */}
          <g transform="translate(310, 70)">
            <rect x="0" y="0" width="240" height="140" fill="#F0FDF4" stroke="#10B981" strokeWidth="2" rx="8" />

            <text x="30" y="50" fontSize="48" fontWeight="bold" fill="#10B981">3</text>
            <line x1="25" y1="55" x2="60" y2="55" stroke="#333" strokeWidth="2" />
            <text x="30" y="95" fontSize="48" fontWeight="bold" fill="#10B981">4</text>

            <g transform="translate(80, 20)">
              <text x="0" y="0" fontSize="16" fontWeight="bold">"Waltz Time"</text>
              <text x="0" y="22" fontSize="13" fill="#666">3 beats per measure</text>
              <text x="0" y="40" fontSize="13" fill="#666">Quarter note = 1 beat</text>
              <text x="0" y="65" fontSize="12" fill="#10B981" fontWeight="bold">Count: 1 - 2 - 3</text>

              <g transform="translate(0, 75)">
                {[1, 2, 3].map((n, i) => (
                  <circle key={i} cx={i * 30} cy="0" r="10" fill="#10B981" />
                ))}
              </g>
            </g>
          </g>

          {/* 6/8 Time */}
          <g transform="translate(50, 230)">
            <rect x="0" y="0" width="240" height="140" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="8" />

            <text x="30" y="50" fontSize="48" fontWeight="bold" fill="#F59E0B">6</text>
            <line x1="25" y1="55" x2="60" y2="55" stroke="#333" strokeWidth="2" />
            <text x="30" y="95" fontSize="48" fontWeight="bold" fill="#F59E0B">8</text>

            <g transform="translate(80, 20)">
              <text x="0" y="0" fontSize="16" fontWeight="bold">"Compound Time"</text>
              <text x="0" y="22" fontSize="13" fill="#666">6 beats per measure</text>
              <text x="0" y="40" fontSize="13" fill="#666">Eighth note = 1 beat</text>
              <text x="0" y="65" fontSize="12" fill="#F59E0B" fontWeight="bold">Count: 1-2-3 4-5-6</text>

              <g transform="translate(0, 75)">
                {[1, 2, 3, 4, 5, 6].map((n, i) => (
                  <circle key={i} cx={i * 18} cy="0" r="8" fill={i < 3 ? '#F59E0B' : '#F97316'} />
                ))}
              </g>
            </g>
          </g>

          {/* 2/4 Time */}
          <g transform="translate(310, 230)">
            <rect x="0" y="0" width="240" height="140" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2" rx="8" />

            <text x="30" y="50" fontSize="48" fontWeight="bold" fill="#EC4899">2</text>
            <line x1="25" y1="55" x2="60" y2="55" stroke="#333" strokeWidth="2" />
            <text x="30" y="95" fontSize="48" fontWeight="bold" fill="#EC4899">4</text>

            <g transform="translate(80, 20)">
              <text x="0" y="0" fontSize="16" fontWeight="bold">"March Time"</text>
              <text x="0" y="22" fontSize="13" fill="#666">2 beats per measure</text>
              <text x="0" y="40" fontSize="13" fill="#666">Quarter note = 1 beat</text>
              <text x="0" y="65" fontSize="12" fill="#EC4899" fontWeight="bold">Count: 1 - 2</text>

              <g transform="translate(0, 75)">
                {[1, 2].map((n, i) => (
                  <circle key={i} cx={i * 30} cy="0" r="10" fill="#EC4899" />
                ))}
              </g>
            </g>
          </g>

          {/* Explanation */}
          <g transform="translate(50, 400)">
            <rect x="0" y="0" width="500" height="120" fill="#F3F4F6" stroke="#6B7280" strokeWidth="2" rx="8" />
            <text x="250" y="30" fontSize="16" fontWeight="bold" textAnchor="middle">How to Read Time Signatures:</text>

            <g transform="translate(20, 45)">
              <text x="0" y="0" fontSize="14" fill="#333">
                <tspan x="0" dy="0">• <tspan fontWeight="bold">Top number</tspan> = beats per measure</tspan>
                <tspan x="0" dy="22">• <tspan fontWeight="bold">Bottom number</tspan> = which note gets one beat</tspan>
                <tspan x="0" dy="22">   (4 = quarter note, 8 = eighth note)</tspan>
              </text>
            </g>
          </g>
        </svg>

        <div className="mt-6 max-w-2xl space-y-4">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">Most Common: 4/4 Time</h3>
            <p className="text-sm text-blue-800">
              Also called "common time" - used in rock, pop, country, and most modern music.
              Think of songs like "Let It Be," "Wonderwall," or "Sweet Child O' Mine."
            </p>
          </div>

          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <h3 className="font-bold text-green-900 mb-2">Waltz Feel: 3/4 Time</h3>
            <p className="text-sm text-green-800">
              Has a "1-2-3, 1-2-3" flowing feel. Used in waltzes and some ballads.
              Example: "Happy Birthday," "Amazing Grace," piano pieces by Chopin.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Counting Basics
  if (type === 'counting-basics') {
    return (
      <div className="flex flex-col items-center max-w-3xl">
        <svg width="650" height="500" viewBox="0 0 650 500" className="border rounded-lg bg-gradient-to-b from-purple-50 to-white">
          <text x="325" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">How to Count Rhythm</text>

          {/* Quarter notes */}
          <g transform="translate(50, 70)">
            <rect x="0" y="0" width="550" height="90" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" rx="8" />
            <text x="10" y="25" fontSize="15" fontWeight="bold">Quarter Notes (4/4 time):</text>

            {[1, 2, 3, 4].map((num, i) => (
              <g key={i} transform={`translate(${50 + i * 120}, 35)`}>
                {/* Note */}
                <ellipse cx="20" cy="10" rx="16" ry="11" fill="#000" />
                <line x1="34" y1="10" x2="34" y2="-20" stroke="#000" strokeWidth="3" />

                {/* Count below */}
                <text x="20" y="45" fontSize="24" fontWeight="bold" fill="#3B82F6" textAnchor="middle">
                  {num}
                </text>
              </g>
            ))}
          </g>

          {/* Eighth notes */}
          <g transform="translate(50, 180)">
            <rect x="0" y="0" width="550" height="110" fill="#F0FDF4" stroke="#10B981" strokeWidth="2" rx="8" />
            <text x="10" y="25" fontSize="15" fontWeight="bold">Eighth Notes (4/4 time):</text>

            {[1, 2, 3, 4].map((num, i) => (
              <g key={i}>
                {/* Count number */}
                <text x={40 + i * 130} y="80" fontSize="22" fontWeight="bold" fill="#10B981" textAnchor="middle">
                  {num}
                </text>
                <text x={100 + i * 130} y="80" fontSize="22" fontWeight="bold" fill="#059669" textAnchor="middle">
                  &
                </text>

                {/* Two eighth notes */}
                <g transform={`translate(${25 + i * 130}, 40)`}>
                  <ellipse cx="0" cy="5" rx="14" ry="9" fill="#000" />
                  <line x1="12" y1="5" x2="12" y2="-20" stroke="#000" strokeWidth="2.5" />

                  <ellipse cx="30" cy="5" rx="14" ry="9" fill="#000" />
                  <line x1="42" y1="5" x2="42" y2="-20" stroke="#000" strokeWidth="2.5" />

                  {/* Beam */}
                  <rect x="12" y="-20" width="30" height="4" fill="#000" />
                </g>
              </g>
            ))}

            <text x="275" y="105" fontSize="13" fill="#666" textAnchor="middle">
              Say "1-and-2-and-3-and-4-and"
            </text>
          </g>

          {/* Sixteenth notes */}
          <g transform="translate(50, 310)">
            <rect x="0" y="0" width="550" height="130" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="8" />
            <text x="10" y="25" fontSize="15" fontWeight="bold">Sixteenth Notes (4/4 time):</text>

            {[1, 2].map((num, i) => (
              <g key={i}>
                {/* Counting */}
                <g transform={`translate(${30 + i * 270}, 90)`}>
                  <text x="0" y="0" fontSize="18" fontWeight="bold" fill="#F59E0B" textAnchor="middle">{num}</text>
                  <text x="50" y="0" fontSize="18" fontWeight="bold" fill="#F97316" textAnchor="middle">e</text>
                  <text x="100" y="0" fontSize="18" fontWeight="bold" fill="#FB923C" textAnchor="middle">&</text>
                  <text x="150" y="0" fontSize="18" fontWeight="bold" fill="#FDBA74" textAnchor="middle">a</text>
                </g>

                {/* Four sixteenth notes */}
                <g transform={`translate(${15 + i * 270}, 45)`}>
                  {[0, 22, 44, 66].map((x, j) => (
                    <g key={j} transform={`translate(${x}, 0)`}>
                      <ellipse cx="0" cy="5" rx="12" ry="8" fill="#000" />
                      <line x1="10" y1="5" x2="10" y2="-22" stroke="#000" strokeWidth="2" />
                    </g>
                  ))}
                  {/* Beams */}
                  <rect x="10" y="-22" width="66" height="3" fill="#000" />
                  <rect x="10" y="-16" width="66" height="3" fill="#000" />
                </g>
              </g>
            ))}

            <text x="275" y="120" fontSize="13" fill="#666" textAnchor="middle">
              Say "1-e-and-a, 2-e-and-a, 3-e-and-a, 4-e-and-a"
            </text>
          </g>
        </svg>

        <div className="mt-6 max-w-2xl space-y-4">
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <h3 className="font-bold text-purple-900 mb-2">🎵 Practice Method:</h3>
            <ul className="space-y-1 text-sm text-purple-800">
              <li>• Use a metronome set to 60 BPM (one beat per second)</li>
              <li>• Tap your foot on each beat (1, 2, 3, 4)</li>
              <li>• Say the counts out loud while playing</li>
              <li>• Start with quarter notes, master them before moving to eighths</li>
              <li>• Record yourself and listen back for evenness</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">💡 Pro Tip:</h3>
            <p className="text-sm text-blue-800">
              The "and" (&) always falls exactly halfway between beats. If you can count eighth notes
              evenly, you've mastered the foundation of rhythm!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Rest Values
  if (type === 'rest-values') {
    return (
      <div className="flex flex-col items-center max-w-3xl">
        <svg width="600" height="450" viewBox="0 0 600 450" className="border rounded-lg bg-white">
          <text x="300" y="35" fontSize="24" textAnchor="middle" fontWeight="bold">Rest Values (Silence)</text>
          <text x="300" y="60" fontSize="14" textAnchor="middle" fill="#666">
            Rests are just as important as notes!
          </text>

          {/* Staff lines for visual context */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1="50" y1={100 + i * 15} x2="550" y2={100 + i * 15} stroke="#999" strokeWidth="1" />
          ))}

          {/* Whole Rest */}
          <g transform="translate(80, 120)">
            <rect x="-20" y="-10" width="90" height="80" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" rx="6" opacity="0.8" />
            <rect x="0" y="0" width="25" height="8" fill="#000" />
            <text x="12" y="35" fontSize="13" fontWeight="bold" textAnchor="middle">Whole</text>
            <text x="12" y="50" fontSize="13" fontWeight="bold" textAnchor="middle">Rest</text>
            <text x="12" y="65" fontSize="11" fill="#666" textAnchor="middle">4 beats</text>
          </g>

          {/* Half Rest */}
          <g transform="translate(200, 120)">
            <rect x="-20" y="-10" width="90" height="80" fill="#F0FDF4" stroke="#10B981" strokeWidth="2" rx="6" opacity="0.8" />
            <rect x="0" y="-8" width="25" height="8" fill="#000" />
            <text x="12" y="35" fontSize="13" fontWeight="bold" textAnchor="middle">Half</text>
            <text x="12" y="50" fontSize="13" fontWeight="bold" textAnchor="middle">Rest</text>
            <text x="12" y="65" fontSize="11" fill="#666" textAnchor="middle">2 beats</text>
          </g>

          {/* Quarter Rest */}
          <g transform="translate(320, 120)">
            <rect x="-20" y="-10" width="90" height="80" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="6" opacity="0.8" />
            {/* Quarter rest symbol */}
            <path d="M 5 -5 L 10 0 L 5 5 L 15 8 L 8 12" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="12" y="35" fontSize="13" fontWeight="bold" textAnchor="middle">Quarter</text>
            <text x="12" y="50" fontSize="13" fontWeight="bold" textAnchor="middle">Rest</text>
            <text x="12" y="65" fontSize="11" fill="#666" textAnchor="middle">1 beat</text>
          </g>

          {/* Eighth Rest */}
          <g transform="translate(440, 120)">
            <rect x="-20" y="-10" width="90" height="80" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2" rx="6" opacity="0.8" />
            {/* Eighth rest symbol */}
            <circle cx="10" cy="0" r="3" fill="#000" />
            <path d="M 10 0 L 12 8" stroke="#000" strokeWidth="3" strokeLinecap="round" />
            <text x="12" y="35" fontSize="13" fontWeight="bold" textAnchor="middle">Eighth</text>
            <text x="12" y="50" fontSize="13" fontWeight="bold" textAnchor="middle">Rest</text>
            <text x="12" y="65" fontSize="11" fill="#666" textAnchor="middle">½ beat</text>
          </g>

          {/* Example measure with rests */}
          <g transform="translate(50, 250)">
            <rect x="0" y="0" width="500" height="140" fill="#F9FAFB" stroke="#6B7280" strokeWidth="2" rx="8" />
            <text x="250" y="30" fontSize="16" fontWeight="bold" textAnchor="middle">Example Rhythm (4/4 time):</text>

            {/* Mini staff */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="30" y1={50 + i * 12} x2="470" y2={50 + i * 12} stroke="#999" strokeWidth="1" />
            ))}

            {/* Rhythm: Quarter note, Quarter rest, Two eighth notes, Half rest */}
            <g transform="translate(50, 62)">
              {/* Quarter note */}
              <ellipse cx="0" cy="0" rx="14" ry="10" fill="#000" />
              <line x1="12" y1="0" x2="12" y2="-25" stroke="#000" strokeWidth="2.5" />
              <text x="0" y="35" fontSize="16" fontWeight="bold" fill="#3B82F6" textAnchor="middle">1</text>
            </g>

            <g transform="translate(130, 62)">
              {/* Quarter rest */}
              <path d="M 0 -5 L 5 0 L 0 5 L 10 8 L 3 12" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <text x="5" y="35" fontSize="16" fontWeight="bold" fill="#EF4444" textAnchor="middle">2</text>
            </g>

            <g transform="translate(200, 62)">
              {/* Two eighth notes */}
              <ellipse cx="0" cy="0" rx="12" ry="9" fill="#000" />
              <line x1="10" y1="0" x2="10" y2="-22" stroke="#000" strokeWidth="2" />

              <ellipse cx="25" cy="0" rx="12" ry="9" fill="#000" />
              <line x1="35" y1="0" x2="35" y2="-22" stroke="#000" strokeWidth="2" />

              <rect x="10" y="-22" width="25" height="3" fill="#000" />

              <text x="12" y="35" fontSize="14" fontWeight="bold" fill="#10B981" textAnchor="middle">3 &</text>
            </g>

            <g transform="translate(310, 62)">
              {/* Half rest */}
              <rect x="0" y="-8" width="22" height="7" fill="#000" />
              <text x="11" y="35" fontSize="16" fontWeight="bold" fill="#EF4444" textAnchor="middle">4</text>
            </g>

            {/* Bar line */}
            <line x1="420" y1="50" x2="420" y2="98" stroke="#000" strokeWidth="3" />
          </g>
        </svg>

        <div className="mt-6 max-w-2xl space-y-4">
          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <h3 className="font-bold text-red-900 mb-2">⚠️ Important Rule:</h3>
            <p className="text-sm text-red-800">
              When you see a rest, DON'T play! But DO count the beats in your head.
              Rests create space and rhythm in music - they're not "doing nothing," they're part of the music!
            </p>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <h3 className="font-bold text-purple-900 mb-2">💡 Practice Tip:</h3>
            <p className="text-sm text-purple-800">
              When practicing with rests, lift your hand off the strings or keys during the rest,
              but keep counting out loud. This reinforces that the silence is intentional and rhythmic.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
