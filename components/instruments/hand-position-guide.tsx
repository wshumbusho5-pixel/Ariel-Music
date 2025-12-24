'use client';

interface HandPositionGuideProps {
  type: 'guitar-left' | 'guitar-right' | 'piano-posture' | 'finger-numbering';
  size?: 'sm' | 'md' | 'lg';
}

export function HandPositionGuide({ type, size = 'md' }: HandPositionGuideProps) {
  const sizeConfig = {
    sm: { width: 200, height: 200 },
    md: { width: 300, height: 300 },
    lg: { width: 400, height: 400 },
  };

  const config = sizeConfig[size];

  // Guitar Left Hand (Fretting Hand)
  if (type === 'guitar-left') {
    return (
      <div className="flex flex-col items-center">
        <svg width={config.width} height={config.height} viewBox="0 0 300 300" className="border rounded-lg bg-white">
          {/* Neck */}
          <rect x="100" y="50" width="100" height="200" fill="#8B4513" stroke="#654321" strokeWidth="2" />

          {/* Frets */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="100"
              y1={50 + i * 50}
              x2="200"
              y2={50 + i * 50}
              stroke="#333"
              strokeWidth="2"
            />
          ))}

          {/* Strings */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={110 + i * 16}
              y1="50"
              x2={110 + i * 16}
              y2="250"
              stroke="#C0C0C0"
              strokeWidth="1.5"
            />
          ))}

          {/* Hand illustration */}
          <g>
            {/* Palm/back of hand */}
            <ellipse cx="50" cy="150" rx="30" ry="60" fill="#FDB7B0" stroke="#333" strokeWidth="1" opacity="0.9" />

            {/* Thumb (behind neck) */}
            <ellipse cx="250" cy="150" rx="15" ry="25" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
            <text x="250" y="155" fontSize="10" textAnchor="middle" fill="#333" fontWeight="bold">T</text>

            {/* Fingers on fretboard */}
            {/* Index finger */}
            <circle cx="130" cy="110" r="12" fill="#3B82F6" stroke="#333" strokeWidth="1" />
            <text x="130" y="115" fontSize="10" textAnchor="middle" fill="white" fontWeight="bold">1</text>
            <line x1="50" y1="130" x2="130" y2="110" stroke="#FDB7B0" strokeWidth="8" strokeLinecap="round" />

            {/* Middle finger */}
            <circle cx="146" cy="130" r="12" fill="#10B981" stroke="#333" strokeWidth="1" />
            <text x="146" y="135" fontSize="10" textAnchor="middle" fill="white" fontWeight="bold">2</text>
            <line x1="50" y1="140" x2="146" y2="130" stroke="#FDB7B0" strokeWidth="8" strokeLinecap="round" />

            {/* Ring finger */}
            <circle cx="162" cy="150" r="12" fill="#F59E0B" stroke="#333" strokeWidth="1" />
            <text x="162" y="155" fontSize="10" textAnchor="middle" fill="white" fontWeight="bold">3</text>
            <line x1="50" y1="150" x2="162" y2="150" stroke="#FDB7B0" strokeWidth="8" strokeLinecap="round" />

            {/* Pinky */}
            <circle cx="178" cy="170" r="12" fill="#EF4444" stroke="#333" strokeWidth="1" />
            <text x="178" y="175" fontSize="10" textAnchor="middle" fill="white" fontWeight="bold">4</text>
            <line x1="50" y1="160" x2="178" y2="170" stroke="#FDB7B0" strokeWidth="8" strokeLinecap="round" />
          </g>

          {/* Labels */}
          <text x="150" y="280" fontSize="14" textAnchor="middle" fontWeight="bold">Left Hand Position</text>
        </svg>

        <div className="mt-4 max-w-sm text-sm text-gray-700 bg-blue-50 p-4 rounded-lg">
          <p className="font-semibold mb-2">Key Points:</p>
          <ul className="space-y-1 text-xs">
            <li>• <span className="font-bold text-blue-600">Thumb</span> stays behind the neck (middle)</li>
            <li>• <span className="font-bold text-blue-600">Fingers</span> curved, like holding a ball</li>
            <li>• Press with <span className="font-bold">fingertips</span>, not pads</li>
            <li>• Keep wrist straight, not bent</li>
          </ul>
        </div>
      </div>
    );
  }

  // Guitar Right Hand (Picking/Strumming)
  if (type === 'guitar-right') {
    return (
      <div className="flex flex-col items-center">
        <svg width={config.width} height={config.height} viewBox="0 0 300 300" className="border rounded-lg bg-white">
          {/* Guitar body (simplified) */}
          <ellipse cx="150" cy="180" rx="80" ry="60" fill="#CD853F" stroke="#8B4513" strokeWidth="3" />
          <circle cx="150" cy="180" r="25" fill="#333" />

          {/* Strings */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={120 + i * 10}
              y1="50"
              x2={120 + i * 10}
              y2="260"
              stroke="#C0C0C0"
              strokeWidth="1.5"
            />
          ))}

          {/* Hand/Arm */}
          <g>
            {/* Forearm */}
            <rect x="80" y="10" width="140" height="40" rx="20" fill="#FDB7B0" stroke="#333" strokeWidth="1" />

            {/* Palm */}
            <ellipse cx="150" cy="100" rx="40" ry="30" fill="#FDB7B0" stroke="#333" strokeWidth="1" />

            {/* Thumb (anchored on body) */}
            <ellipse cx="130" cy="140" rx="12" ry="20" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
            <text x="130" y="145" fontSize="10" textAnchor="middle" fill="#333" fontWeight="bold">T</text>

            {/* Picking fingers */}
            {/* Index */}
            <ellipse cx="155" cy="145" rx="8" ry="22" fill="#3B82F6" stroke="#333" strokeWidth="1" transform="rotate(15 155 145)" />
            <text x="155" y="150" fontSize="9" textAnchor="middle" fill="white" fontWeight="bold">i</text>

            {/* Middle */}
            <ellipse cx="165" cy="148" rx="8" ry="22" fill="#10B981" stroke="#333" strokeWidth="1" transform="rotate(10 165 148)" />
            <text x="165" y="153" fontSize="9" textAnchor="middle" fill="white" fontWeight="bold">m</text>

            {/* Ring */}
            <ellipse cx="175" cy="150" rx="8" ry="20" fill="#F59E0B" stroke="#333" strokeWidth="1" transform="rotate(5 175 150)" />
            <text x="175" y="155" fontSize="9" textAnchor="middle" fill="white" fontWeight="bold">a</text>

            {/* Motion arc (strumming) */}
            <path
              d="M 100 160 Q 150 200 200 160"
              stroke="#3B82F6"
              strokeWidth="2"
              fill="none"
              strokeDasharray="4 4"
              opacity="0.5"
            />
            <text x="150" y="210" fontSize="12" textAnchor="middle" fill="#3B82F6" fontWeight="bold">↓ Strum ↓</text>
          </g>

          <text x="150" y="285" fontSize="14" textAnchor="middle" fontWeight="bold">Right Hand Position</text>
        </svg>

        <div className="mt-4 max-w-sm text-sm text-gray-700 bg-green-50 p-4 rounded-lg">
          <p className="font-semibold mb-2">Key Points:</p>
          <ul className="space-y-1 text-xs">
            <li>• <span className="font-bold text-green-600">Wrist</span> loose and relaxed</li>
            <li>• <span className="font-bold text-green-600">Motion</span> from wrist, not arm</li>
            <li>• Light grip on pick (if using)</li>
            <li>• Fingers naturally curved</li>
          </ul>
        </div>
      </div>
    );
  }

  // Piano Hand Posture
  if (type === 'piano-posture') {
    return (
      <div className="flex flex-col items-center">
        <svg width={config.width} height={config.height} viewBox="0 0 300 300" className="border rounded-lg bg-white">
          {/* Piano keys (side view) */}
          <rect x="50" y="180" width="200" height="60" fill="#E5E5E5" stroke="#333" strokeWidth="2" />
          {/* White keys */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x={50 + i * 28}
              y="180"
              width="26"
              height="60"
              fill="white"
              stroke="#333"
              strokeWidth="1"
            />
          ))}
          {/* Black keys */}
          {[0, 1, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={65 + i * 28 + (i > 1 ? 28 : 0)}
              y="180"
              width="16"
              height="35"
              fill="#333"
            />
          ))}

          {/* Bench/seat */}
          <rect x="100" y="250" width="100" height="10" fill="#8B4513" stroke="#654321" strokeWidth="2" />

          {/* Hand (curved position) */}
          <g>
            {/* Forearm */}
            <line x1="150" y1="80" x2="150" y2="150" stroke="#FDB7B0" strokeWidth="25" strokeLinecap="round" />

            {/* Palm */}
            <ellipse cx="150" cy="155" rx="30" ry="20" fill="#FDB7B0" stroke="#333" strokeWidth="1" />

            {/* Curved fingers on keys */}
            {/* Thumb */}
            <path
              d="M 130 165 Q 125 175 115 185"
              stroke="#FDB7B0"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="115" cy="185" r="8" fill="#3B82F6" stroke="#333" strokeWidth="1" />
            <text x="115" y="190" fontSize="8" textAnchor="middle" fill="white" fontWeight="bold">1</text>

            {/* Index */}
            <path
              d="M 140 165 Q 135 175 135 190"
              stroke="#FDB7B0"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="135" cy="190" r="8" fill="#10B981" stroke="#333" strokeWidth="1" />
            <text x="135" y="195" fontSize="8" textAnchor="middle" fill="white" fontWeight="bold">2</text>

            {/* Middle */}
            <path
              d="M 150 165 Q 150 175 150 192"
              stroke="#FDB7B0"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="150" cy="192" r="8" fill="#F59E0B" stroke="#333" strokeWidth="1" />
            <text x="150" y="197" fontSize="8" textAnchor="middle" fill="white" fontWeight="bold">3</text>

            {/* Ring */}
            <path
              d="M 160 165 Q 163 175 163 190"
              stroke="#FDB7B0"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="163" cy="190" r="8" fill="#EF4444" stroke="#333" strokeWidth="1" />
            <text x="163" y="195" fontSize="8" textAnchor="middle" fill="white" fontWeight="bold">4</text>

            {/* Pinky */}
            <path
              d="M 170 165 Q 177 175 180 188"
              stroke="#FDB7B0"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="180" cy="188" r="7" fill="#A855F7" stroke="#333" strokeWidth="1" />
            <text x="180" y="192" fontSize="8" textAnchor="middle" fill="white" fontWeight="bold">5</text>

            {/* Wrist height indicator */}
            <line x1="50" y1="155" x2="90" y2="155" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4 2" />
            <text x="35" y="158" fontSize="10" fill="#3B82F6" fontWeight="bold">Wrist Level</text>
          </g>

          <text x="150" y="280" fontSize="14" textAnchor="middle" fontWeight="bold">Piano Hand Position</text>
        </svg>

        <div className="mt-4 max-w-sm text-sm text-gray-700 bg-purple-50 p-4 rounded-lg">
          <p className="font-semibold mb-2">Key Points:</p>
          <ul className="space-y-1 text-xs">
            <li>• <span className="font-bold text-purple-600">Fingers curved</span> - like holding a ball</li>
            <li>• <span className="font-bold text-purple-600">Wrist level</span> with keyboard (not drooping)</li>
            <li>• Fingertips contact keys, not flat fingers</li>
            <li>• Relaxed shoulders and arms</li>
          </ul>
        </div>
      </div>
    );
  }

  // Finger Numbering System
  if (type === 'finger-numbering') {
    return (
      <div className="flex flex-col items-center">
        <svg width={config.width} height={config.height} viewBox="0 0 400 300" className="border rounded-lg bg-white">
          {/* Left Hand */}
          <g>
            <text x="100" y="30" fontSize="16" textAnchor="middle" fontWeight="bold">Left Hand</text>

            {/* Hand outline (simplified) */}
            <ellipse cx="100" cy="100" rx="35" ry="50" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Fingers */}
            {/* Thumb */}
            <ellipse cx="65" cy="90" rx="12" ry="25" fill="#FDB7B0" stroke="#333" strokeWidth="2" transform="rotate(-30 65 90)" />
            <circle cx="65" cy="90" r="15" fill="#3B82F6" opacity="0.8" />
            <text x="65" y="95" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">1</text>

            {/* Index */}
            <rect x="85" y="50" width="15" height="45" rx="7" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="92" cy="60" r="15" fill="#10B981" opacity="0.8" />
            <text x="92" y="65" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">2</text>

            {/* Middle */}
            <rect x="102" y="45" width="15" height="50" rx="7" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="109" cy="55" r="15" fill="#F59E0B" opacity="0.8" />
            <text x="109" y="60" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">3</text>

            {/* Ring */}
            <rect x="119" y="50" width="15" height="45" rx="7" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="126" cy="60" r="15" fill="#EF4444" opacity="0.8" />
            <text x="126" y="65" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">4</text>

            {/* Pinky */}
            <rect x="135" y="60" width="13" height="35" rx="6" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="141" cy="70" r="14" fill="#A855F7" opacity="0.8" />
            <text x="141" y="75" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">5</text>
          </g>

          {/* Right Hand (mirrored) */}
          <g>
            <text x="300" y="30" fontSize="16" textAnchor="middle" fontWeight="bold">Right Hand</text>

            <ellipse cx="300" cy="100" rx="35" ry="50" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Pinky */}
            <rect x="252" y="60" width="13" height="35" rx="6" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="258" cy="70" r="14" fill="#A855F7" opacity="0.8" />
            <text x="258" y="75" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">5</text>

            {/* Ring */}
            <rect x="266" y="50" width="15" height="45" rx="7" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="273" cy="60" r="15" fill="#EF4444" opacity="0.8" />
            <text x="273" y="65" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">4</text>

            {/* Middle */}
            <rect x="283" y="45" width="15" height="50" rx="7" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="290" cy="55" r="15" fill="#F59E0B" opacity="0.8" />
            <text x="290" y="60" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">3</text>

            {/* Index */}
            <rect x="300" y="50" width="15" height="45" rx="7" fill="#FDB7B0" stroke="#333" strokeWidth="2" />
            <circle cx="307" cy="60" r="15" fill="#10B981" opacity="0.8" />
            <text x="307" y="65" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">2</text>

            {/* Thumb */}
            <ellipse cx="335" cy="90" rx="12" ry="25" fill="#FDB7B0" stroke="#333" strokeWidth="2" transform="rotate(30 335 90)" />
            <circle cx="335" cy="90" r="15" fill="#3B82F6" opacity="0.8" />
            <text x="335" y="95" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle">1</text>
          </g>

          {/* Legend */}
          <g>
            <text x="200" y="180" fontSize="16" textAnchor="middle" fontWeight="bold">Finger Numbers</text>

            <g transform="translate(100, 200)">
              <circle cx="0" cy="0" r="12" fill="#3B82F6" />
              <text x="0" y="5" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">1</text>
              <text x="20" y="5" fontSize="12">Thumb</text>
            </g>

            <g transform="translate(100, 230)">
              <circle cx="0" cy="0" r="12" fill="#10B981" />
              <text x="0" y="5" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">2</text>
              <text x="20" y="5" fontSize="12">Index</text>
            </g>

            <g transform="translate(200, 200)">
              <circle cx="0" cy="0" r="12" fill="#F59E0B" />
              <text x="0" y="5" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">3</text>
              <text x="20" y="5" fontSize="12">Middle</text>
            </g>

            <g transform="translate(200, 230)">
              <circle cx="0" cy="0" r="12" fill="#EF4444" />
              <text x="0" y="5" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">4</text>
              <text x="20" y="5" fontSize="12">Ring</text>
            </g>

            <g transform="translate(300, 215)">
              <circle cx="0" cy="0" r="12" fill="#A855F7" />
              <text x="0" y="5" fontSize="12" fontWeight="bold" fill="white" textAnchor="middle">5</text>
              <text x="20" y="5" fontSize="12">Pinky</text>
            </g>
          </g>
        </svg>

        <div className="mt-4 max-w-md text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
          <p className="font-semibold mb-2">Universal Numbering System:</p>
          <p className="text-xs">This finger numbering is used worldwide for both guitar and piano. Numbers appear in sheet music, chord diagrams, and lesson materials.</p>
        </div>
      </div>
    );
  }

  return null;
}
