'use client';

interface TechniqueGuideProps {
  type:
    | 'strumming-basic'
    | 'strumming-patterns'
    | 'fingerpicking-travis'
    | 'fingerpicking-basic'
    | 'drum-grip-matched'
    | 'drum-grip-traditional'
    | 'barre-chord-technique'
    | 'chord-transition';
  size?: 'sm' | 'md' | 'lg';
}

export function TechniqueGuide({ type, size = 'md' }: TechniqueGuideProps) {
  const sizeMap = {
    sm: { width: 300, height: 350 },
    md: { width: 400, height: 450 },
    lg: { width: 500, height: 550 },
  };

  const { width, height } = sizeMap[size];

  // Basic Strumming with Motion Arrows
  if (type === 'strumming-basic') {
    return (
      <div className="flex flex-col items-center">
        <svg width={width} height={height} viewBox="0 0 400 450" className="border rounded-lg bg-gradient-to-b from-blue-50 to-white">
          {/* Guitar strings (side view) */}
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1="120"
                y1={150 + i * 30}
                x2="320"
                y2={150 + i * 30}
                stroke="#333"
                strokeWidth={1 + i * 0.3}
              />
            ))}
          </g>

          {/* Hand/Pick */}
          <g>
            {/* Pick */}
            <polygon
              points="200,100 210,110 200,120 190,110"
              fill="#E74C3C"
              stroke="#C0392B"
              strokeWidth="2"
            />

            {/* Thumb/fingers holding pick */}
            <ellipse cx="200" cy="110" rx="15" ry="20" fill="#FDB7B0" stroke="#333" strokeWidth="1.5" />
          </g>

          {/* Downstroke Motion */}
          <g>
            <defs>
              <marker id="arrowdown" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                <polygon points="0 0, 10 5, 0 10" fill="#3B82F6" />
              </marker>
            </defs>
            <path
              d="M 180 120 Q 175 180 170 240"
              stroke="#3B82F6"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrowdown)"
              strokeDasharray="5,5"
            />
            <text x="140" y="180" fontSize="16" fill="#3B82F6" fontWeight="bold">DOWN</text>
          </g>

          {/* Upstroke Motion */}
          <g>
            <defs>
              <marker id="arrowup" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                <polygon points="0 0, 10 5, 0 10" fill="#10B981" />
              </marker>
            </defs>
            <path
              d="M 250 240 Q 255 180 260 120"
              stroke="#10B981"
              strokeWidth="4"
              fill="none"
              markerEnd="url(#arrowup)"
              strokeDasharray="5,5"
            />
            <text x="265" y="180" fontSize="16" fill="#10B981" fontWeight="bold">UP</text>
          </g>

          {/* Wrist pivot point indicator */}
          <circle cx="200" cy="85" r="6" fill="#F59E0B" stroke="#333" strokeWidth="2" />
          <line x1="200" y1="85" x2="200" y2="60" stroke="#F59E0B" strokeWidth="2" />
          <text x="210" y="60" fontSize="13" fill="#F59E0B" fontWeight="bold">Pivot from wrist,</text>
          <text x="210" y="75" fontSize="13" fill="#F59E0B" fontWeight="bold">not elbow!</text>

          <text x="200" y="430" fontSize="20" textAnchor="middle" fontWeight="bold">Basic Strumming Motion</text>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">✓ Key Points:</h3>
            <ul className="space-y-1 text-sm text-blue-800">
              <li>• Motion comes from the wrist, not the whole arm</li>
              <li>• Keep your arm relaxed and steady</li>
              <li>• Downstrokes are typically on beat (1, 2, 3, 4)</li>
              <li>• Upstrokes fill in the "and" counts</li>
              <li>• Start slow and focus on even, smooth strokes</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Common Strumming Patterns
  if (type === 'strumming-patterns') {
    return (
      <div className="flex flex-col items-center">
        <svg width={width} height={500} viewBox="0 0 500 500" className="border rounded-lg bg-white">
          <text x="250" y="30" fontSize="22" textAnchor="middle" fontWeight="bold">Popular Strumming Patterns</text>

          {/* Pattern 1: Down Down Up Up Down Up */}
          <g transform="translate(0, 50)">
            <rect x="50" y="0" width="400" height="100" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" rx="8" />
            <text x="60" y="25" fontSize="14" fontWeight="bold">Pattern 1: "The Basic"</text>
            <text x="60" y="45" fontSize="12" fill="#666">D  D  U  U  D  U</text>

            {/* Visual arrows */}
            {['D', 'D', 'U', 'U', 'D', 'U'].map((dir, i) => (
              <g key={i}>
                <text x={60 + i * 60} y="75" fontSize="18" fontWeight="bold" fill={dir === 'D' ? '#3B82F6' : '#10B981'}>
                  {dir}
                </text>
                {dir === 'D' ? (
                  <polygon points={`${65 + i * 60},80 ${65 + i * 60},90 ${70 + i * 60},85`} fill="#3B82F6" />
                ) : (
                  <polygon points={`${65 + i * 60},95 ${65 + i * 60},85 ${70 + i * 60},90`} fill="#10B981" />
                )}
              </g>
            ))}
            <text x="400" y="90" fontSize="11" fill="#666" textAnchor="end">4/4 Time</text>
          </g>

          {/* Pattern 2: Down Down Up Down Up */}
          <g transform="translate(0, 170)">
            <rect x="50" y="0" width="400" height="100" fill="#F0FDF4" stroke="#10B981" strokeWidth="2" rx="8" />
            <text x="60" y="25" fontSize="14" fontWeight="bold">Pattern 2: "Folk Strum"</text>
            <text x="60" y="45" fontSize="12" fill="#666">D  -  D  U  -  D  U</text>

            {[
              { dir: 'D', x: 0 },
              { dir: 'D', x: 2 },
              { dir: 'U', x: 3 },
              { dir: 'D', x: 5 },
              { dir: 'U', x: 6 }
            ].map((item, i) => (
              <g key={i}>
                <text x={60 + item.x * 50} y="75" fontSize="18" fontWeight="bold" fill={item.dir === 'D' ? '#3B82F6' : '#10B981'}>
                  {item.dir}
                </text>
                {item.dir === 'D' ? (
                  <polygon points={`${65 + item.x * 50},80 ${65 + item.x * 50},90 ${70 + item.x * 50},85`} fill="#3B82F6" />
                ) : (
                  <polygon points={`${65 + item.x * 50},95 ${65 + item.x * 50},85 ${70 + item.x * 50},90`} fill="#10B981" />
                )}
              </g>
            ))}
            <text x="400" y="90" fontSize="11" fill="#666" textAnchor="end">3/4 Time</text>
          </g>

          {/* Pattern 3: Reggae */}
          <g transform="translate(0, 290)">
            <rect x="50" y="0" width="400" height="100" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="8" />
            <text x="60" y="25" fontSize="14" fontWeight="bold">Pattern 3: "Reggae Skank"</text>
            <text x="60" y="45" fontSize="12" fill="#666">-  D  -  D  -  D  -  D</text>

            {[1, 3, 5, 7].map((beat, i) => (
              <g key={i}>
                <text x={60 + beat * 40} y="75" fontSize="18" fontWeight="bold" fill="#3B82F6">
                  D
                </text>
                <polygon points={`${65 + beat * 40},80 ${65 + beat * 40},90 ${70 + beat * 40},85`} fill="#3B82F6" />
              </g>
            ))}
            <text x="60" y="90" fontSize="11" fill="#F59E0B" fontWeight="bold">Off-beat emphasis</text>
            <text x="400" y="90" fontSize="11" fill="#666" textAnchor="end">4/4 Time</text>
          </g>

          <text x="250" y="480" fontSize="12" textAnchor="middle" fill="#666">
            D = Downstroke  |  U = Upstroke  |  - = Rest/Mute
          </text>
        </svg>

        <div className="mt-6 max-w-md bg-purple-50 border-l-4 border-purple-500 p-4">
          <h3 className="font-bold text-purple-900 mb-2">💡 Practice Tip:</h3>
          <p className="text-sm text-purple-800">
            Keep your strumming hand moving in time even during rests - just don't hit the strings.
            This helps maintain rhythm consistency.
          </p>
        </div>
      </div>
    );
  }

  // Travis Picking Pattern
  if (type === 'fingerpicking-travis') {
    return (
      <div className="flex flex-col items-center">
        <svg width={width} height={height} viewBox="0 0 400 450" className="border rounded-lg bg-gradient-to-b from-amber-50 to-white">
          <text x="200" y="30" fontSize="20" textAnchor="middle" fontWeight="bold">Travis Picking Pattern</text>

          {/* Guitar strings (top view) */}
          <g>
            {[6, 5, 4, 3, 2, 1].map((string, i) => (
              <g key={i}>
                <line
                  x1="80"
                  y1={80 + i * 40}
                  x2="320"
                  y2={80 + i * 40}
                  stroke="#333"
                  strokeWidth={1.5 + (6 - string) * 0.2}
                />
                <text x="50" y={85 + i * 40} fontSize="14" fill="#666" fontWeight="bold">{string}</text>
              </g>
            ))}
          </g>

          {/* Finger assignments with color coding */}
          <g>
            {/* Thumb (p) on bass strings */}
            <circle cx="120" cy="80" r="12" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            <text x="120" y="86" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">p</text>

            <circle cx="120" cy="120" r="12" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            <text x="120" y="126" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">p</text>

            <circle cx="120" cy="160" r="12" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            <text x="120" y="166" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">p</text>

            {/* Index (i) */}
            <circle cx="200" cy="200" r="12" fill="#3B82F6" stroke="#1E40AF" strokeWidth="2" />
            <text x="200" y="206" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">i</text>

            {/* Middle (m) */}
            <circle cx="240" cy="240" r="12" fill="#10B981" stroke="#065F46" strokeWidth="2" />
            <text x="240" y="246" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">m</text>

            {/* Ring (a) */}
            <circle cx="280" cy="280" r="12" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <text x="280" y="286" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">a</text>
          </g>

          {/* Pattern sequence */}
          <g transform="translate(50, 340)">
            <rect x="0" y="0" width="300" height="80" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="8" />
            <text x="150" y="25" fontSize="14" fontWeight="bold" textAnchor="middle">Common Pattern (4/4 time):</text>

            {/* Pattern: p i m a m i */}
            {[
              { finger: 'p', color: '#9333EA', x: 20 },
              { finger: 'i', color: '#3B82F6', x: 70 },
              { finger: 'm', color: '#10B981', x: 120 },
              { finger: 'a', color: '#F59E0B', x: 170 },
              { finger: 'm', color: '#10B981', x: 220 },
              { finger: 'i', color: '#3B82F6', x: 270 }
            ].map((item, i) => (
              <g key={i}>
                <circle cx={item.x} cy="55" r="10" fill={item.color} />
                <text x={item.x} y="60" fontSize="12" fill="white" fontWeight="bold" textAnchor="middle">
                  {item.finger}
                </text>
              </g>
            ))}
          </g>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
            <h3 className="font-bold text-amber-900 mb-2">Finger Legend:</h3>
            <ul className="space-y-1 text-sm text-amber-800">
              <li>• <strong>p</strong> (pulgar/thumb) = Bass strings (6, 5, 4)</li>
              <li>• <strong>i</strong> (índice/index) = 3rd string</li>
              <li>• <strong>m</strong> (medio/middle) = 2nd string</li>
              <li>• <strong>a</strong> (anular/ring) = 1st string</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">✓ Practice Tips:</h3>
            <ul className="space-y-1 text-sm text-blue-800">
              <li>• Thumb alternates between bass strings</li>
              <li>• Keep fingers curved, plucking from knuckle</li>
              <li>• Start VERY slow - speed comes with accuracy</li>
              <li>• The pattern repeats continuously</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Basic Fingerpicking
  if (type === 'fingerpicking-basic') {
    return (
      <div className="flex flex-col items-center">
        <svg width={width} height={400} viewBox="0 0 400 400" className="border rounded-lg bg-gradient-to-b from-green-50 to-white">
          <text x="200" y="30" fontSize="20" textAnchor="middle" fontWeight="bold">Basic Fingerpicking Technique</text>

          {/* Hand illustration */}
          <g transform="translate(200, 100)">
            {/* Palm */}
            <ellipse cx="0" cy="80" rx="40" ry="50" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Thumb */}
            <g>
              <ellipse cx="-50" cy="70" rx="12" ry="30" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" transform="rotate(-30, -50, 70)" />
              <text x="-50" y="75" fontSize="12" fill="white" fontWeight="bold" textAnchor="middle">p</text>
            </g>

            {/* Index finger */}
            <g>
              <rect x="-25" y="10" width="15" height="50" rx="7" fill="#3B82F6" stroke="#1E40AF" strokeWidth="2" />
              <text x="-17" y="38" fontSize="12" fill="white" fontWeight="bold">i</text>
            </g>

            {/* Middle finger */}
            <g>
              <rect x="-5" y="0" width="15" height="55" rx="7" fill="#10B981" stroke="#065F46" strokeWidth="2" />
              <text x="3" y="30" fontSize="12" fill="white" fontWeight="bold">m</text>
            </g>

            {/* Ring finger */}
            <g>
              <rect x="15" y="5" width="15" height="52" rx="7" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
              <text x="23" y="33" fontSize="12" fill="white" fontWeight="bold">a</text>
            </g>

            {/* Pinky (optional) */}
            <g>
              <rect x="35" y="20" width="13" height="40" rx="6" fill="#E5E7EB" stroke="#6B7280" strokeWidth="2" />
              <text x="41" y="43" fontSize="10" fill="#666" fontWeight="bold">c</text>
            </g>

            {/* Strings */}
            {[-80, -60, -40, -20, 0, 20].map((x, i) => (
              <line key={i} x1={x} y1="-50" x2={x} y2="150" stroke="#333" strokeWidth="1.5" opacity="0.3" />
            ))}
          </g>

          <text x="200" y="290" fontSize="14" textAnchor="middle" fill="#666">Fingers rest gently on strings</text>

          {/* Angle indicator */}
          <g>
            <path d="M 100 320 L 140 340" stroke="#F59E0B" strokeWidth="3" />
            <text x="50" y="330" fontSize="12" fill="#F59E0B" fontWeight="bold">45° angle</text>
            <text x="50" y="345" fontSize="11" fill="#F59E0B">to strings</text>
          </g>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <h3 className="font-bold text-green-900 mb-2">✓ Proper Technique:</h3>
            <ul className="space-y-1 text-sm text-green-800">
              <li>• Fingernails trimmed or shaped (personal preference)</li>
              <li>• Fingers slightly curved, like holding a ball</li>
              <li>• Pluck through the string, not upward</li>
              <li>• Thumb moves independently from fingers</li>
              <li>• Rest hand lightly on bridge for stability</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Drum Matched Grip
  if (type === 'drum-grip-matched') {
    return (
      <div className="flex flex-col items-center">
        <svg width={width} height={height} viewBox="0 0 400 450" className="border rounded-lg bg-gradient-to-b from-red-50 to-white">
          <text x="200" y="30" fontSize="20" textAnchor="middle" fontWeight="bold">Matched Grip (Drumsticks)</text>

          {/* Left hand */}
          <g transform="translate(100, 120)">
            <text x="0" y="-20" fontSize="14" fontWeight="bold" fill="#3B82F6">Left Hand</text>

            {/* Hand */}
            <ellipse cx="30" cy="80" rx="35" ry="45" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Fingers wrapped around stick */}
            <g>
              <rect x="15" y="50" width="10" height="30" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="25" y="45" width="10" height="35" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="35" y="48" width="10" height="32" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="45" y="52" width="10" height="28" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
            </g>

            {/* Drumstick */}
            <rect x="20" y="30" width="8" height="120" fill="#D2691E" stroke="#8B4513" strokeWidth="2" rx="4" />
            <ellipse cx="24" cy="145" rx="6" ry="10" fill="#F5F5DC" stroke="#333" strokeWidth="1.5" />

            {/* Fulcrum point */}
            <circle cx="30" cy="65" r="5" fill="#F59E0B" stroke="#333" strokeWidth="2" />
            <line x1="45" y1="65" x2="70" y2="65" stroke="#F59E0B" strokeWidth="2" />
            <text x="75" y="65" fontSize="11" fill="#F59E0B" fontWeight="bold">Fulcrum</text>
            <text x="75" y="78" fontSize="10" fill="#F59E0B">(balance point)</text>
          </g>

          {/* Right hand */}
          <g transform="translate(250, 120)">
            <text x="0" y="-20" fontSize="14" fontWeight="bold" fill="#10B981">Right Hand</text>

            {/* Hand */}
            <ellipse cx="30" cy="80" rx="35" ry="45" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Fingers */}
            <g>
              <rect x="15" y="50" width="10" height="30" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="25" y="45" width="10" height="35" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="35" y="48" width="10" height="32" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="45" y="52" width="10" height="28" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
            </g>

            {/* Drumstick */}
            <rect x="20" y="30" width="8" height="120" fill="#D2691E" stroke="#8B4513" strokeWidth="2" rx="4" />
            <ellipse cx="24" cy="145" rx="6" ry="10" fill="#F5F5DC" stroke="#333" strokeWidth="1.5" />
          </g>

          {/* Side view detail */}
          <g transform="translate(150, 320)">
            <rect x="0" y="0" width="200" height="100" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="8" />
            <text x="100" y="25" fontSize="13" fontWeight="bold" textAnchor="middle">Side View: 45° Angle</text>

            {/* Stick at angle */}
            <line x1="50" y1="80" x2="150" y2="50" stroke="#D2691E" strokeWidth="6" strokeLinecap="round" />

            {/* Angle arc */}
            <path d="M 70 80 Q 90 70 110 60" stroke="#3B82F6" strokeWidth="2" fill="none" />
            <text x="90" y="75" fontSize="11" fill="#3B82F6" fontWeight="bold">45°</text>
          </g>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <h3 className="font-bold text-red-900 mb-2">✓ Key Points:</h3>
            <ul className="space-y-1 text-sm text-red-800">
              <li>• Hold stick between thumb and index finger (fulcrum)</li>
              <li>• Other three fingers wrap loosely around stick</li>
              <li>• Stick at 45° angle to drum head</li>
              <li>• Both hands use identical grip (hence "matched")</li>
              <li>• Allow stick to bounce naturally (rebound)</li>
              <li>• Grip firm but not tight - let it breathe!</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Drum Traditional Grip
  if (type === 'drum-grip-traditional') {
    return (
      <div className="flex flex-col items-center">
        <svg width={width} height={height} viewBox="0 0 400 450" className="border rounded-lg bg-gradient-to-b from-purple-50 to-white">
          <text x="200" y="30" fontSize="20" textAnchor="middle" fontWeight="bold">Traditional Grip (Jazz/Marching)</text>

          {/* Left hand - underhand */}
          <g transform="translate(80, 120)">
            <text x="20" y="-20" fontSize="14" fontWeight="bold" fill="#9333EA">Left Hand (Underhand)</text>

            {/* Hand rotated */}
            <ellipse cx="40" cy="80" rx="40" ry="35" fill="#FDB7B0" stroke="#333" strokeWidth="2" transform="rotate(20, 40, 80)" />

            {/* Thumb */}
            <ellipse cx="25" cy="95" rx="10" ry="22" fill="#FDB7B0" stroke="#333" strokeWidth="1.5" transform="rotate(45, 25, 95)" />

            {/* Stick resting in webbing */}
            <rect x="18" y="50" width="7" height="110" fill="#D2691E" stroke="#8B4513" strokeWidth="2" rx="3" transform="rotate(25, 22, 105)" />
            <ellipse cx="12" cy="145" rx="5" ry="9" fill="#F5F5DC" stroke="#333" strokeWidth="1.5" transform="rotate(25, 12, 145)" />

            {/* Webbing indicator */}
            <circle cx="30" cy="70" r="6" fill="#F59E0B" stroke="#333" strokeWidth="2" />
            <line x1="45" y1="60" x2="65" y2="50" stroke="#F59E0B" strokeWidth="2" />
            <text x="70" y="50" fontSize="10" fill="#F59E0B" fontWeight="bold">Rests in</text>
            <text x="70" y="62" fontSize="10" fill="#F59E0B" fontWeight="bold">webbing</text>
          </g>

          {/* Right hand - overhand (same as matched) */}
          <g transform="translate(250, 120)">
            <text x="-10" y="-20" fontSize="14" fontWeight="bold" fill="#10B981">Right Hand (Overhand)</text>

            <ellipse cx="30" cy="80" rx="35" ry="45" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            <g>
              <rect x="15" y="50" width="10" height="30" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="25" y="45" width="10" height="35" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
              <rect x="35" y="48" width="10" height="32" rx="5" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
            </g>

            <rect x="20" y="30" width="8" height="120" fill="#D2691E" stroke="#8B4513" strokeWidth="2" rx="4" />
            <ellipse cx="24" cy="145" rx="6" ry="10" fill="#F5F5DC" stroke="#333" strokeWidth="1.5" />

            <text x="-15" y="180" fontSize="11" fill="#10B981">(Same as matched grip)</text>
          </g>

          {/* Motion arrows */}
          <g transform="translate(100, 280)">
            <rect x="0" y="0" width="200" height="120" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" rx="8" />
            <text x="100" y="25" fontSize="13" fontWeight="bold" textAnchor="middle">Left Hand Motion</text>

            {/* Rotation motion */}
            <ellipse cx="100" cy="70" rx="40" ry="25" fill="none" stroke="#9333EA" strokeWidth="3" strokeDasharray="5,5" />
            <polygon points="135,65 145,70 135,75" fill="#9333EA" />

            <text x="100" y="105" fontSize="11" textAnchor="middle" fill="#666">Rotates from forearm,</text>
            <text x="100" y="118" fontSize="11" textAnchor="middle" fill="#666">not just wrist</text>
          </g>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <h3 className="font-bold text-purple-900 mb-2">Traditional Grip Details:</h3>
            <ul className="space-y-1 text-sm text-purple-800">
              <li>• Left stick rests in webbing between thumb and index</li>
              <li>• Thumb on top of stick</li>
              <li>• Middle finger provides upward pressure</li>
              <li>• Motion comes from forearm rotation</li>
              <li>• Popular in jazz and marching bands</li>
              <li>• Takes more practice than matched grip</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h3 className="font-bold text-blue-900 mb-2">💡 Which Should You Learn?</h3>
            <p className="text-sm text-blue-800">
              <strong>Matched grip</strong> is easier for beginners and more versatile.
              <strong>Traditional grip</strong> is preferred by some jazz drummers and offers unique tonal possibilities on the snare.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Barre Chord Technique
  if (type === 'barre-chord-technique') {
    return (
      <div className="flex flex-col items-center">
        <svg width={width} height={height} viewBox="0 0 400 450" className="border rounded-lg bg-gradient-to-b from-orange-50 to-white">
          <text x="200" y="30" fontSize="20" textAnchor="middle" fontWeight="bold">Barre Chord Technique</text>

          {/* Fretboard section */}
          <g transform="translate(100, 60)">
            {/* Frets */}
            <rect x="0" y="0" width="200" height="180" fill="#CD853F" stroke="#8B4513" strokeWidth="2" />
            <line x1="0" y1="0" x2="0" y2="180" stroke="#333" strokeWidth="4" />
            <line x1="50" y1="0" x2="50" y2="180" stroke="#666" strokeWidth="2" />
            <line x1="100" y1="0" x2="100" y2="180" stroke="#666" strokeWidth="2" />
            <line x1="150" y1="0" x2="150" y2="180" stroke="#666" strokeWidth="2" />

            {/* Strings */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1="0" y1={20 + i * 28} x2="200" y2={20 + i * 28} stroke="#E8E8E8" strokeWidth="2" />
            ))}

            {/* Index finger barre */}
            <rect x="22" y="10" width="12" height="160" rx="6" fill="#3B82F6" stroke="#1E40AF" strokeWidth="2" opacity="0.9" />
            <text x="28" y="95" fontSize="16" fill="white" fontWeight="bold">1</text>

            {/* Other fingers */}
            <circle cx="125" cy="76" r="10" fill="#10B981" stroke="#065F46" strokeWidth="2" />
            <text x="125" y="81" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">2</text>

            <circle cx="125" cy="132" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <text x="125" y="137" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">3</text>

            <circle cx="175" cy="104" r="10" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <text x="175" y="109" fontSize="14" fill="white" fontWeight="bold" textAnchor="middle">4</text>
          </g>

          {/* Side view showing pressure points */}
          <g transform="translate(50, 280)">
            <rect x="0" y="0" width="300" height="140" fill="#FFF7ED" stroke="#F59E0B" strokeWidth="2" rx="8" />
            <text x="150" y="25" fontSize="14" fontWeight="bold" textAnchor="middle">Side View: Pressure Points</text>

            {/* Neck */}
            <rect x="50" y="50" width="200" height="30" fill="#8B4513" stroke="#654321" strokeWidth="2" />

            {/* Thumb behind */}
            <ellipse cx="150" cy="95" rx="20" ry="15" fill="#9333EA" stroke="#6B21A8" strokeWidth="2" />
            <text x="150" y="100" fontSize="12" fill="white" fontWeight="bold" textAnchor="middle">👍</text>

            {/* Finger on front */}
            <ellipse cx="150" cy="40" rx="25" ry="12" fill="#3B82F6" stroke="#1E40AF" strokeWidth="2" />

            {/* Pressure arrows */}
            <defs>
              <marker id="arrowpressure" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#DC2626" />
              </marker>
            </defs>
            <line x1="150" y1="52" x2="150" y2="63" stroke="#DC2626" strokeWidth="3" markerEnd="url(#arrowpressure)" />
            <line x1="150" y1="82" x2="150" y2="71" stroke="#DC2626" strokeWidth="3" markerEnd="url(#arrowpressure)" />

            <text x="180" y="70" fontSize="11" fill="#DC2626" fontWeight="bold">Pinch from</text>
            <text x="180" y="83" fontSize="11" fill="#DC2626" fontWeight="bold">both sides</text>
          </g>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4">
            <h3 className="font-bold text-orange-900 mb-2">✓ Barre Chord Tips:</h3>
            <ul className="space-y-1 text-sm text-orange-800">
              <li>• Use the bony side of your index finger, not the soft pad</li>
              <li>• Thumb pushes from behind the neck (creates pinch)</li>
              <li>• Keep index finger close to fret wire, not in the middle</li>
              <li>• Roll index finger slightly toward headstock</li>
              <li>• Other fingers tip should be perpendicular to fretboard</li>
              <li>• Build strength gradually - it takes time!</li>
            </ul>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <h3 className="font-bold text-red-900 mb-2">✗ Common Mistakes:</h3>
            <ul className="space-y-1 text-sm text-red-800">
              <li>• Using soft part of finger (causes buzzing)</li>
              <li>• Barring in middle of fret (harder to press)</li>
              <li>• Thumb too high on neck (reduces leverage)</li>
              <li>• Squeezing too hard with just index finger</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Chord Transition Technique
  if (type === 'chord-transition') {
    return (
      <div className="flex flex-col items-center">
        <svg width={500} height={400} viewBox="0 0 500 400" className="border rounded-lg bg-white">
          <text x="250" y="30" fontSize="20" textAnchor="middle" fontWeight="bold">Smooth Chord Transitions</text>

          {/* G Chord */}
          <g transform="translate(50, 80)">
            <rect x="0" y="0" width="80" height="120" fill="#E0F2FE" stroke="#3B82F6" strokeWidth="2" rx="8" />
            <text x="40" y="25" fontSize="16" fontWeight="bold" textAnchor="middle">G Major</text>

            {/* Simplified fretboard */}
            {[0, 1, 2].map(i => (
              <line key={i} x1="10" y1={45 + i * 20} x2="70" y2={45 + i * 20} stroke="#666" strokeWidth="1" />
            ))}

            {/* Finger positions */}
            <circle cx="25" cy="55" r="6" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
            <text x="25" y="59" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">2</text>

            <circle cx="40" cy="85" r="6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            <text x="40" y="89" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">3</text>

            <circle cx="55" cy="95" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
            <text x="55" y="99" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">4</text>
          </g>

          {/* Arrow showing transition */}
          <g>
            <defs>
              <marker id="arrowtransition" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto">
                <polygon points="0 0, 10 5, 0 10" fill="#9333EA" />
              </marker>
            </defs>
            <path d="M 145 140 L 205 140" stroke="#9333EA" strokeWidth="4" markerEnd="url(#arrowtransition)" />
            <text x="175" y="130" fontSize="14" fill="#9333EA" fontWeight="bold" textAnchor="middle">Transition</text>
          </g>

          {/* C Chord */}
          <g transform="translate(220, 80)">
            <rect x="0" y="0" width="80" height="120" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" rx="8" />
            <text x="40" y="25" fontSize="16" fontWeight="bold" textAnchor="middle">C Major</text>

            {[0, 1, 2].map(i => (
              <line key={i} x1="10" y1={45 + i * 20} x2="70" y2={45 + i * 20} stroke="#666" strokeWidth="1" />
            ))}

            <circle cx="25" cy="65" r="6" fill="#3B82F6" stroke="#1E40AF" strokeWidth="1.5" />
            <text x="25" y="69" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">1</text>

            <circle cx="40" cy="85" r="6" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
            <text x="40" y="89" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">2</text>

            <circle cx="55" cy="75" r="6" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            <text x="55" y="79" fontSize="10" fill="white" fontWeight="bold" textAnchor="middle">3</text>
          </g>

          {/* Anchor finger highlight */}
          <g transform="translate(320, 80)">
            <rect x="0" y="0" width="150" height="200" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" rx="8" />
            <text x="75" y="25" fontSize="14" fontWeight="bold" textAnchor="middle">💡 Anchor Technique</text>

            <text x="10" y="50" fontSize="12" fill="#666">Notice: Finger 2 stays</text>
            <text x="10" y="65" fontSize="12" fill="#666">in almost same position!</text>

            <circle cx="75" cy="90" r="8" fill="#10B981" stroke="#065F46" strokeWidth="2" />
            <text x="75" y="95" fontSize="12" fill="white" fontWeight="bold" textAnchor="middle">2</text>

            <text x="75" y="115" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#10B981">ANCHOR FINGER</text>

            <text x="10" y="140" fontSize="11" fill="#666">Keep it down during</text>
            <text x="10" y="155" fontSize="11" fill="#666">transition for smooth</text>
            <text x="10" y="170" fontSize="11" fill="#666">chord changes</text>
          </g>

          {/* Practice tip */}
          <g transform="translate(50, 240)">
            <rect x="0" y="0" width="420" height="130" fill="#F0F9FF" stroke="#3B82F6" strokeWidth="2" rx="8" />
            <text x="210" y="25" fontSize="15" fontWeight="bold" textAnchor="middle">Practice Method: "Freeze Frame"</text>

            <g transform="translate(20, 40)">
              <circle cx="10" cy="10" r="8" fill="#3B82F6" />
              <text x="8" y="15" fontSize="12" fill="white" fontWeight="bold">1</text>
              <text x="25" y="15" fontSize="12" fill="#333">Play G chord, lift all fingers</text>
            </g>

            <g transform="translate(20, 65)">
              <circle cx="10" cy="10" r="8" fill="#3B82F6" />
              <text x="8" y="15" fontSize="12" fill="white" fontWeight="bold">2</text>
              <text x="25" y="15" fontSize="12" fill="#333">Hover fingers in C chord shape (don't press)</text>
            </g>

            <g transform="translate(20, 90)">
              <circle cx="10" cy="10" r="8" fill="#3B82F6" />
              <text x="8" y="15" fontSize="12" fill="white" fontWeight="bold">3</text>
              <text x="25" y="15" fontSize="12" fill="#333">Press down ALL fingers at once - Play C chord</text>
            </g>
          </g>
        </svg>

        <div className="mt-6 max-w-md bg-purple-50 border-l-4 border-purple-500 p-4">
          <h3 className="font-bold text-purple-900 mb-2">⚡ Speed Building Tips:</h3>
          <ul className="space-y-1 text-sm text-purple-800">
            <li>• Practice transitions, not just chords</li>
            <li>• Use a metronome - start slow, increase gradually</li>
            <li>• Look for anchor fingers (fingers that don't move)</li>
            <li>• Practice "air transitions" - hover without pressing</li>
            <li>• Muscle memory takes 30+ days - be patient!</li>
          </ul>
        </div>
      </div>
    );
  }

  return null;
}
