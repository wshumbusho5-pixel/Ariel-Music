'use client';

interface PostureGuideProps {
  type: 'guitar-sitting' | 'piano-sitting' | 'standing-guitar';
}

export function PostureGuide({ type }: PostureGuideProps) {
  if (type === 'guitar-sitting') {
    return (
      <div className="flex flex-col items-center">
        <svg width="400" height="500" viewBox="0 0 400 500" className="border rounded-lg bg-gradient-to-b from-blue-50 to-white">
          {/* Chair */}
          <rect x="150" y="380" width="100" height="15" fill="#8B4513" stroke="#654321" strokeWidth="2" />
          <rect x="160" y="395" width="10" height="80" fill="#8B4513" stroke="#654321" strokeWidth="2" />
          <rect x="230" y="395" width="10" height="80" fill="#8B4513" stroke="#654321" strokeWidth="2" />
          <rect x="140" y="300" width="120" height="80" fill="#CD853F" stroke="#8B4513" strokeWidth="2" />

          {/* Person - Body */}
          <g>
            {/* Torso */}
            <ellipse cx="200" cy="240" rx="45" ry="70" fill="#4A90E2" stroke="#2E5C8A" strokeWidth="2" />

            {/* Head */}
            <circle cx="200" cy="150" r="30" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Neck */}
            <rect x="190" y="175" width="20" height="25" fill="#FDB7B0" stroke="#333" strokeWidth="1" />

            {/* Left arm (holding guitar neck) */}
            <line x1="160" y1="220" x2="120" y2="260" stroke="#FDB7B0" strokeWidth="20" strokeLinecap="round" />
            <line x1="120" y1="260" x2="100" y2="280" stroke="#FDB7B0" strokeWidth="18" strokeLinecap="round" />

            {/* Right arm (strumming) */}
            <line x1="240" y1="220" x2="280" y2="260" stroke="#FDB7B0" strokeWidth="20" strokeLinecap="round" />
            <line x1="280" y1="260" x2="300" y2="300" stroke="#FDB7B0" strokeWidth="18" strokeLinecap="round" />

            {/* Legs */}
            <rect x="175" y="305" width="20" height="75" fill="#2C3E50" stroke="#1A252F" strokeWidth="2" />
            <rect x="205" y="305" width="20" height="75" fill="#2C3E50" stroke="#1A252F" strokeWidth="2" />

            {/* Feet */}
            <ellipse cx="185" cy="385" rx="15" ry="8" fill="#333" stroke="#000" strokeWidth="1" />
            <ellipse cx="215" cy="385" rx="15" ry="8" fill="#333" stroke="#000" strokeWidth="1" />
          </g>

          {/* Guitar */}
          <g>
            {/* Body */}
            <ellipse cx="250" cy="300" rx="50" ry="60" fill="#CD853F" stroke="#8B4513" strokeWidth="3" />
            <circle cx="250" cy="300" r="20" fill="#333" />

            {/* Neck */}
            <rect x="95" y="260" width="80" height="25" fill="#8B4513" stroke="#654321" strokeWidth="2" />

            {/* Headstock */}
            <rect x="75" y="255" width="25" height="35" fill="#8B4513" stroke="#654321" strokeWidth="2" />
          </g>

          {/* Annotation arrows and text */}
          <g>
            {/* Back straight */}
            <line x1="130" y1="200" x2="130" y2="300" stroke="#10B981" strokeWidth="3" markerEnd="url(#arrowgreen)" />
            <text x="100" y="250" fontSize="12" fill="#10B981" fontWeight="bold">Back</text>
            <text x="95" y="265" fontSize="12" fill="#10B981" fontWeight="bold">Straight</text>

            {/* Guitar position */}
            <path d="M 210 330 L 210 360" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="210" cy="370" r="4" fill="#F59E0B" />
            <text x="215" y="375" fontSize="11" fill="#F59E0B" fontWeight="bold">On right thigh</text>

            {/* Feet flat */}
            <line x1="185" y1="420" x2="185" y2="430" stroke="#3B82F6" strokeWidth="2" />
            <line x1="215" y1="420" x2="215" y2="430" stroke="#3B82F6" strokeWidth="2" />
            <text x="160" y="450" fontSize="11" fill="#3B82F6" fontWeight="bold">Feet flat on floor</text>
          </g>

          <defs>
            <marker id="arrowgreen" markerWidth="10" markerHeight="10" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#10B981" />
            </marker>
          </defs>

          <text x="200" y="485" fontSize="18" textAnchor="middle" fontWeight="bold">Proper Sitting Posture (Guitar)</text>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <h3 className="font-bold text-green-900 mb-2">✓ DO:</h3>
            <ul className="space-y-1 text-sm text-green-800">
              <li>• Sit at edge of chair for better posture control</li>
              <li>• Keep back straight, shoulders relaxed</li>
              <li>• Guitar rests on right thigh (if right-handed)</li>
              <li>• Both feet flat on floor</li>
              <li>• Neck angled upward at ~45°</li>
            </ul>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <h3 className="font-bold text-red-900 mb-2">✗ DON'T:</h3>
            <ul className="space-y-1 text-sm text-red-800">
              <li>• Hunch over the guitar</li>
              <li>• Rest guitar flat on lap</li>
              <li>• Cross your legs</li>
              <li>• Lean back in chair</li>
              <li>• Tense your shoulders</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'piano-sitting') {
    return (
      <div className="flex flex-col items-center">
        <svg width="400" height="500" viewBox="0 0 400 500" className="border rounded-lg bg-gradient-to-b from-purple-50 to-white">
          {/* Piano bench */}
          <rect x="140" y="320" width="120" height="15" fill="#8B4513" stroke="#654321" strokeWidth="2" />
          <rect x="150" y="335" width="10" height="50" fill="#8B4513" stroke="#654321" strokeWidth="2" />
          <rect x="240" y="335" width="10" height="50" fill="#8B4513" stroke="#654321" strokeWidth="2" />

          {/* Piano (side view) */}
          <g>
            {/* Keyboard */}
            <rect x="100" y="240" width="200" height="40" fill="#E5E5E5" stroke="#333" strokeWidth="2" />
            {/* Keys detail */}
            {[...Array(14)].map((_, i) => (
              <rect key={i} x={100 + i * 14} y="240" width="13" height="40" fill="white" stroke="#999" strokeWidth="0.5" />
            ))}

            {/* Piano body */}
            <rect x="100" y="200" width="200" height="40" fill="#1a1a1a" stroke="#000" strokeWidth="2" />
          </g>

          {/* Person */}
          <g>
            {/* Torso */}
            <ellipse cx="200" cy="260" rx="40" ry="60" fill="#6B46C1" stroke="#4C1D95" strokeWidth="2" />

            {/* Head */}
            <circle cx="200" cy="170" r="28" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Neck */}
            <rect x="192" y="195" width="16" height="20" fill="#FDB7B0" stroke="#333" strokeWidth="1" />

            {/* Arms */}
            <line x1="165" y1="240" x2="130" y2="255" stroke="#FDB7B0" strokeWidth="18" strokeLinecap="round" />
            <line x1="235" y1="240" x2="270" y2="255" stroke="#FDB7B0" strokeWidth="18" strokeLinecap="round" />

            {/* Hands on keyboard */}
            <ellipse cx="130" cy="260" rx="12" ry="8" fill="#FDB7B0" stroke="#333" strokeWidth="1" />
            <ellipse cx="270" cy="260" rx="12" ry="8" fill="#FDB7B0" stroke="#333" strokeWidth="1" />

            {/* Legs */}
            <rect x="180" y="315" width="18" height="70" fill="#2C3E50" stroke="#1A252F" strokeWidth="2" />
            <rect x="202" y="315" width="18" height="70" fill="#2C3E50" stroke="#1A252F" strokeWidth="2" />

            {/* Feet */}
            <ellipse cx="189" cy="390" rx="12" ry="6" fill="#333" />
            <ellipse cx="211" cy="390" rx="12" ry="6" fill="#333" />
          </g>

          {/* Annotations */}
          <g>
            {/* Posture line */}
            <line x1="125" y1="170" x2="125" y2="320" stroke="#10B981" strokeWidth="3" strokeDasharray="5,5" />
            <text x="85" y="245" fontSize="11" fill="#10B981" fontWeight="bold">Straight</text>
            <text x="90" y="258" fontSize="11" fill="#10B981" fontWeight="bold">Posture</text>

            {/* Elbow height */}
            <line x1="300" y1="255" x2="320" y2="255" stroke="#F59E0B" strokeWidth="2" />
            <text x="325" y="250" fontSize="11" fill="#F59E0B" fontWeight="bold">Elbows</text>
            <text x="325" y="263" fontSize="11" fill="#F59E0B" fontWeight="bold">level with</text>
            <text x="325" y="276" fontSize="11" fill="#F59E0B" fontWeight="bold">keyboard</text>

            {/* Feet position */}
            <line x1="189" y1="405" x2="189" y2="420" stroke="#3B82F6" strokeWidth="2" />
            <line x1="211" y1="405" x2="211" y2="420" stroke="#3B82F6" strokeWidth="2" />
            <text x="160" y="440" fontSize="11" fill="#3B82F6" fontWeight="bold">Feet flat</text>
          </g>

          <text x="200" y="485" fontSize="18" textAnchor="middle" fontWeight="bold">Proper Sitting Posture (Piano)</text>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
            <h3 className="font-bold text-purple-900 mb-2">✓ DO:</h3>
            <ul className="space-y-1 text-sm text-purple-800">
              <li>• Sit at front edge of bench</li>
              <li>• Keep back straight, not stiff</li>
              <li>• Elbows slightly higher than keyboard</li>
              <li>• Feet flat on floor or footrest</li>
              <li>• Shoulders relaxed and down</li>
            </ul>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <h3 className="font-bold text-red-900 mb-2">✗ DON'T:</h3>
            <ul className="space-y-1 text-sm text-red-800">
              <li>• Sit too far back on bench</li>
              <li>• Slouch or hunch over</li>
              <li>• Have wrists below keyboard level</li>
              <li>• Dangle feet off the ground</li>
              <li>• Raise shoulders while playing</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'standing-guitar') {
    return (
      <div className="flex flex-col items-center">
        <svg width="350" height="550" viewBox="0 0 350 550" className="border rounded-lg bg-gradient-to-b from-orange-50 to-white">
          {/* Person */}
          <g>
            {/* Head */}
            <circle cx="175" cy="80" r="30" fill="#FDB7B0" stroke="#333" strokeWidth="2" />

            {/* Neck */}
            <rect x="167" y="105" width="16" height="25" fill="#FDB7B0" stroke="#333" strokeWidth="1" />

            {/* Torso */}
            <ellipse cx="175" cy="200" rx="50" ry="80" fill="#E74C3C" stroke="#C0392B" strokeWidth="2" />

            {/* Arms */}
            <line x1="130" y1="170" x2="90" y2="210" stroke="#FDB7B0" strokeWidth="22" strokeLinecap="round" />
            <line x1="90" y1="210" x2="80" y2="250" stroke="#FDB7B0" strokeWidth="20" strokeLinecap="round" />

            <line x1="220" y1="170" x2="260" y2="210" stroke="#FDB7B0" strokeWidth="22" strokeLinecap="round" />
            <line x1="260" y1="210" x2="270" y2="280" stroke="#FDB7B0" strokeWidth="20" strokeLinecap="round" />

            {/* Legs */}
            <rect x="155" y="275" width="22" height="120" fill="#2C3E50" stroke="#1A252F" strokeWidth="2" />
            <rect x="173" y="275" width="22" height="120" fill="#2C3E50" stroke="#1A252F" strokeWidth="2" />

            {/* Feet */}
            <ellipse cx="166" cy="400" rx="18" ry="10" fill="#333" stroke="#000" strokeWidth="2" />
            <ellipse cx="184" cy="400" rx="18" ry="10" fill="#333" stroke="#000" strokeWidth="2" />
          </g>

          {/* Guitar */}
          <g>
            {/* Body */}
            <ellipse cx="225" cy="270" rx="55" ry="65" fill="#D2691E" stroke="#8B4513" strokeWidth="3" />
            <circle cx="225" cy="270" r="22" fill="#333" />

            {/* Neck */}
            <rect x="75" y="230" width="85" height="28" fill="#8B4513" stroke="#654321" strokeWidth="2" />

            {/* Headstock */}
            <rect x="55" y="225" width="25" height="38" fill="#8B4513" stroke="#654321" strokeWidth="2" />

            {/* Strap (visible) */}
            <line x1="210" y1="210" x2="175" y2="140" stroke="#333" strokeWidth="6" />
            <line x1="240" y1="330" x2="175" y2="260" stroke="#333" strokeWidth="6" />
          </g>

          {/* Annotations */}
          <g>
            {/* Posture */}
            <line x1="100" y1="80" x2="100" y2="280" stroke="#10B981" strokeWidth="3" strokeDasharray="5,5" />
            <text x="60" y="180" fontSize="12" fill="#10B981" fontWeight="bold">Straight</text>
            <text x="65" y="195" fontSize="12" fill="#10B981" fontWeight="bold">Back</text>

            {/* Strap adjustment */}
            <circle cx="175" cy="150" r="8" fill="#F59E0B" stroke="#333" strokeWidth="2" />
            <text x="185" y="155" fontSize="11" fill="#F59E0B" fontWeight="bold">Strap adjusted</text>
            <text x="185" y="168" fontSize="11" fill="#F59E0B" fontWeight="bold">for comfort</text>

            {/* Feet position */}
            <line x1="140" y1="430" x2="210" y2="430" stroke="#3B82F6" strokeWidth="2" />
            <text x="135" y="450" fontSize="11" fill="#3B82F6" fontWeight="bold">Shoulder-width</text>
            <text x="155" y="463" fontSize="11" fill="#3B82F6" fontWeight="bold">apart</text>
          </g>

          <text x="175" y="520" fontSize="18" textAnchor="middle" fontWeight="bold">Standing Posture (Guitar)</text>
        </svg>

        <div className="mt-6 max-w-md space-y-4">
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4">
            <h3 className="font-bold text-orange-900 mb-2">✓ DO:</h3>
            <ul className="space-y-1 text-sm text-orange-800">
              <li>• Adjust strap so guitar sits at same height as when sitting</li>
              <li>• Keep back straight, shoulders relaxed</li>
              <li>• Feet shoulder-width apart</li>
              <li>• Weight evenly distributed</li>
              <li>• Guitar stable without hand support</li>
            </ul>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <h3 className="font-bold text-red-900 mb-2">✗ DON'T:</h3>
            <ul className="space-y-1 text-sm text-red-800">
              <li>• Wear guitar too low (looks cool but hard to play)</li>
              <li>• Lean to one side</li>
              <li>• Lock your knees</li>
              <li>• Hunch forward</li>
              <li>• Let strap be too loose</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
