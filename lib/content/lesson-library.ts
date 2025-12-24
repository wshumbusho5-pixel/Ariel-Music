// Comprehensive lesson library with rich content

export interface LessonContent {
  id: string;
  title: string;
  description: string;
  category: 'GUITAR' | 'PIANO' | 'DRUMS' | 'VOCAL';
  instrumentType: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  estimatedTime: number; // minutes

  // Rich content
  theory: string;
  objectives: string[];
  prerequisites?: string[];
  tips: string[];
  commonMistakes: string[];
  techniques: string[];

  // Visual content
  chords?: string[];
  scales?: string[];
  exercises: Exercise[];

  // Metadata
  pathId?: string;
  order: number;
  xpReward: number;
}

export interface Exercise {
  title: string;
  description: string;
  steps: string[];
  tempo?: number;
  duration: number; // seconds
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
}

// ===================
// ACOUSTIC GUITAR LESSONS
// ===================

export const ACOUSTIC_GUITAR_LESSONS: LessonContent[] = [
  {
    id: 'ag-001',
    title: 'Guitar Fundamentals: Parts & Posture',
    description: 'Learn the anatomy of the guitar and proper playing posture to build a strong foundation',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'BEGINNER',
    estimatedTime: 15,
    pathId: 'acoustic-beginner',
    order: 1,
    xpReward: 50,

    theory: `The acoustic guitar is a beautiful instrument with a rich, natural sound. Understanding its parts and holding it correctly is crucial for your success.

**Guitar Anatomy:**
- **Headstock**: Where the tuning pegs are located
- **Nut**: Guides strings at the top of the fretboard
- **Frets**: Metal bars that divide the fretboard into semitones
- **Soundhole**: Amplifies the vibrations from the strings
- **Bridge**: Anchors the strings to the body
- **Body**: The hollow chamber that resonates sound

**Why Posture Matters:**
Proper posture prevents injury, improves tone, and makes difficult techniques easier. Many beginners develop bad habits that limit their progress later.`,

    objectives: [
      'Identify all major parts of the acoustic guitar',
      'Achieve proper sitting posture with the guitar',
      'Learn correct hand positioning for both hands',
      'Understand why posture affects your playing'
    ],

    tips: [
      'Keep your back straight and shoulders relaxed - tension is your enemy',
      'The guitar should rest on your right thigh (if right-handed) at a 45° angle',
      'Your fretting hand thumb should be behind the neck, not gripping like a baseball bat',
      'Keep your wrist relatively straight to avoid strain',
      'Sit at the edge of your chair for better posture control'
    ],

    commonMistakes: [
      'Hunching over the guitar - leads to back pain and poor visibility',
      'Gripping the neck too tightly - causes hand fatigue',
      'Resting the guitar flat on your lap - makes playing harder',
      'Looking down constantly - memorize fret positions instead',
      'Tensing shoulders - stay relaxed!'
    ],

    techniques: [
      'Classical sitting position',
      'Casual sitting position',
      'Standing with a strap',
      'Left hand thumb placement',
      'Right hand floating technique'
    ],

    exercises: [
      {
        title: 'Posture Check',
        description: 'Practice assuming the correct position',
        steps: [
          'Sit at the edge of a firm chair',
          'Place guitar on your right thigh (right-handed)',
          'Tilt the neck upward at 45°',
          'Keep back straight, shoulders down',
          'Hold for 2 minutes, release, repeat'
        ],
        duration: 300,
        difficulty: 'EASY'
      },
      {
        title: 'Hand Position Exercise',
        description: 'Learn proper hand placement without playing',
        steps: [
          'Place left thumb on back of neck, middle of fretboard',
          'Curl fingers naturally over fretboard',
          'Touch fingertips to strings without pressing',
          'Keep wrist straight, not bent',
          'Hold for 30 seconds, shake out hands, repeat'
        ],
        duration: 180,
        difficulty: 'EASY'
      }
    ],

    xpReward: 50
  },

  {
    id: 'ag-002',
    title: 'Your First Chords: Em, C, G, D',
    description: 'Master the four essential chords that unlock hundreds of songs',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'BEGINNER',
    estimatedTime: 30,
    pathId: 'acoustic-beginner',
    order: 2,
    xpReward: 100,

    theory: `These four chords - E minor, C Major, G Major, and D Major - are called "open chords" because they use open (unfretted) strings. Together, they form the backbone of thousands of popular songs.

**Why These Chords?**
- **Em (E minor)**: Easiest chord - only 2 fingers
- **C Major**: Foundation of music theory
- **G Major**: Rich, full sound
- **D Major**: Bright, cheerful tone

**Music Theory (Simplified):**
A chord is 3 or more notes played together. Major chords sound "happy," while minor chords sound "sad" or "serious." These four chords work together because they're all in the key of G Major and C Major.`,

    objectives: [
      'Form each chord clearly without buzzing strings',
      'Transition smoothly between chords',
      'Strum each chord evenly',
      'Understand the emotional quality of major vs minor'
    ],

    prerequisites: ['ag-001'],

    chords: ['Em', 'C', 'G', 'D'],

    tips: [
      'Press with your fingertips, not the pads - you need clearance for other strings',
      'Keep fingers curved (like holding a ball) not flat',
      'Press right behind the fret wire, not on top of it',
      'Build finger strength gradually - soreness is normal at first',
      'Practice chord transitions slowly, accuracy before speed',
      'Use a metronome starting at 60 BPM for consistent timing'
    ],

    commonMistakes: [
      'Pressing too hard - you only need enough pressure to avoid buzzing',
      'Finger placement too far from the fret - causes buzzing',
      'Muting adjacent strings accidentally - arch your fingers more',
      'Switching chords too fast before they\'re clean - slow down!',
      'Lifting all fingers at once when changing - move one at a time when possible',
      'Not checking if every string rings clearly'
    ],

    techniques: [
      'Chord formation',
      'Finger independence',
      'Chord transitions',
      'Downstroke strumming',
      'String muting'
    ],

    exercises: [
      {
        title: 'E Minor Mastery',
        description: 'Perfect the easiest chord first',
        steps: [
          'Place middle finger on 2nd fret, A string (5th string)',
          'Place ring finger on 2nd fret, D string (4th string)',
          'Strum all 6 strings',
          'Check each string rings clearly',
          'Hold for 10 seconds, release, repeat 10 times'
        ],
        tempo: 60,
        duration: 300,
        difficulty: 'EASY'
      },
      {
        title: 'C Major Challenge',
        description: 'Build strength and precision',
        steps: [
          'Index finger: 1st fret, B string',
          'Middle finger: 2nd fret, D string',
          'Ring finger: 3rd fret, A string',
          'Strum from A string down (don\'t hit low E)',
          'Practice 20 times, checking clarity each time'
        ],
        tempo: 60,
        duration: 420,
        difficulty: 'MEDIUM'
      },
      {
        title: 'Chord Transition Exercise',
        description: 'Smooth changes between chords',
        steps: [
          'Play Em for 4 downstrokes',
          'Switch to C Major for 4 downstrokes',
          'Back to Em for 4 downstrokes',
          'Continue for 5 minutes',
          'Gradually increase speed as you improve'
        ],
        tempo: 60,
        duration: 600,
        difficulty: 'MEDIUM'
      }
    ],

    xpReward: 100
  },

  {
    id: 'ag-003',
    title: 'Strumming Patterns That Work Everywhere',
    description: 'Learn versatile strumming patterns used in thousands of songs',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'BEGINNER',
    estimatedTime: 25,
    pathId: 'acoustic-beginner',
    order: 3,
    xpReward: 120,

    theory: `Strumming is the rhythmic movement of your picking hand across the strings. It's what brings chords to life and gives songs their groove.

**Anatomy of Strumming:**
- **Downstroke (⬇)**: Strum from low E to high e
- **Upstroke (⬆)**: Strum from high e to low E
- **Rest (x)**: Don't strum, let strings ring or mute

**The Golden Rule:** Your strumming hand should move continuously in an up-down motion, even when not hitting the strings. This keeps your timing steady.

**Why Patterns Matter:**
Different patterns create different "feels" - relaxed, energetic, melancholic, etc. The same chords with different patterns sound like completely different songs.`,

    objectives: [
      'Master 3 essential strumming patterns',
      'Keep steady rhythm with a metronome',
      'Understand down vs up stroke technique',
      'Apply patterns to chord progressions'
    ],

    prerequisites: ['ag-002'],

    tips: [
      'Hold your pick at a 45° angle to the strings, not perpendicular',
      'Use mostly wrist motion, not your whole arm',
      'Keep your strumming hand moving like a pendulum - never stop the motion',
      'Start painfully slow (40 BPM) and increase gradually',
      'Accent (play louder) on the "1" beat of each measure',
      'Relax your grip - tension kills rhythm'
    ],

    commonMistakes: [
      'Stopping the strumming hand motion between strums',
      'Strumming too hard - guitar strings are sensitive',
      'Using all arm movement instead of wrist',
      'Speeding up accidentally (practice with metronome!)',
      'Thinking about chords while strumming - separate the two skills',
      'Not muting strings on the "rest" beats'
    ],

    techniques: [
      'Downstroke technique',
      'Upstroke technique',
      'Wrist motion vs arm motion',
      'Palm muting',
      'Accenting beats',
      'String muting between strums'
    ],

    exercises: [
      {
        title: 'Basic Pattern: All Downstrokes',
        description: 'The foundation of strumming',
        steps: [
          'Set metronome to 60 BPM',
          'Hold an Em chord',
          'Strum down on every beat: ⬇ ⬇ ⬇ ⬇',
          'Count "1, 2, 3, 4" out loud',
          'Practice for 5 minutes until robotic'
        ],
        tempo: 60,
        duration: 300,
        difficulty: 'EASY'
      },
      {
        title: 'Down-Down-Up Pattern',
        description: 'Your first compound pattern',
        steps: [
          'Set metronome to 80 BPM',
          'Pattern: ⬇ ⬇ ⬆ (down, down, up, rest)',
          'Count: "1, 2, and, (4)"',
          'Practice with Em, C, G progression',
          'Each chord gets 1 measure (4 beats)'
        ],
        tempo: 80,
        duration: 480,
        difficulty: 'MEDIUM'
      },
      {
        title: 'Pop/Rock Pattern',
        description: 'The most common pattern in popular music',
        steps: [
          'Pattern: ⬇ ⬇ ⬆ ⬆ ⬇ ⬆',
          'Count: "1, 2, and, 3, and, 4, and"',
          'Play through: G-D-Em-C progression',
          'Practice until you can do it without thinking',
          'Try humming a melody while playing'
        ],
        tempo: 90,
        duration: 600,
        difficulty: 'HARD'
      }
    ],

    xpReward: 120
  }
];

// ===================
// ELECTRIC GUITAR LESSONS
// ===================

export const ELECTRIC_GUITAR_LESSONS: LessonContent[] = [
  {
    id: 'eg-001',
    title: 'Electric Guitar Essentials: Amp & Tone',
    description: 'Master your amplifier controls and understand how to shape your sound',
    category: 'GUITAR',
    instrumentType: 'ELECTRIC_GUITAR',
    difficulty: 'BEGINNER',
    estimatedTime: 20,
    pathId: 'electric-beginner',
    order: 1,
    xpReward: 75,

    theory: `Unlike acoustic guitars, electric guitars rely on amplification and electronics to create sound. Understanding your amp is just as important as learning chords.

**Amplifier Controls:**
- **Volume**: Output level
- **Gain/Drive**: Amount of distortion (overdrive)
- **Treble**: High frequencies (brightness, "sparkle")
- **Middle**: Mid frequencies (presence, "body")
- **Bass**: Low frequencies ("thickness", "warmth")

**Signal Chain:**
Guitar → Cable → (Pedals) → Amplifier → Speaker = Your Sound

**Clean vs Dirty:**
- Clean tone: No distortion, clear note definition
- Dirty/Distorted: Overdriven, sustain, "rock" sound`,

    objectives: [
      'Understand basic amp controls and their effect',
      'Achieve a clean, balanced tone',
      'Learn the difference between clean and distorted tones',
      'Properly connect guitar to amp'
    ],

    tips: [
      'Start with all EQ knobs at 12 o\'clock (noon) - this is "flat"',
      'Add gain gradually - too much distortion masks mistakes',
      'Use your guitar\'s volume knob to control dynamics',
      'Different pickups (neck vs bridge) produce different tones',
      'Always turn the amp on AFTER plugging in your guitar'
    ],

    commonMistakes: [
      'Cranking the gain too high as a beginner',
      'Ignoring the EQ controls completely',
      'Playing only with bridge pickup - explore all pickup positions',
      'Volume too loud in small spaces - protect your ears',
      'Not using a cable in good condition'
    ],

    techniques: [
      'Pickup selection',
      'Volume knob manipulation',
      'EQ adjustment',
      'Clean tone sculpting',
      'Managing feedback'
    ],

    exercises: [
      {
        title: 'Tone Exploration',
        description: 'Discover how each control affects your sound',
        steps: [
          'Set all controls to 12 o\'clock',
          'Play an E minor chord',
          'Turn treble to max - listen to brightness',
          'Turn treble to min - notice dullness',
          'Reset treble. Repeat with bass and middle',
          'Find your preferred "clean" sound'
        ],
        duration: 480,
        difficulty: 'EASY'
      },
      {
        title: 'Pickup Comparison',
        description: 'Understand tonal differences between pickups',
        steps: [
          'Select neck pickup, play Em chord',
          'Notice warm, mellow tone',
          'Switch to bridge pickup, play same chord',
          'Notice brighter, cutting tone',
          'Try middle position for balanced sound',
          'Practice switching during a song'
        ],
        duration: 360,
        difficulty: 'EASY'
      }
    ],

    xpReward: 75
  },

  {
    id: 'eg-002',
    title: 'Power Chords: Rock\'s Secret Weapon',
    description: 'Learn the simple yet powerful two-note chords that define rock music',
    category: 'GUITAR',
    instrumentType: 'ELECTRIC_GUITAR',
    difficulty: 'BEGINNER',
    estimatedTime: 25,
    pathId: 'electric-beginner',
    order: 2,
    xpReward: 100,

    theory: `Power chords are technically not chords (they're intervals), but they're the foundation of rock, punk, and metal music. They consist of only two notes: the root and the fifth.

**Why Power Chords?**
- Simple: Only 2-3 fingers needed
- Versatile: Work with any style
- Powerful: Sound great with distortion
- Moveable: Same shape anywhere on the fretboard

**The Magic:**
Because power chords omit the third (which defines major/minor), they sound neither happy nor sad - they're neutral and aggressive. Perfect for high-gain settings.

**Notation:**
Power chords are written as "5" chords: A5, E5, G5, etc.`,

    objectives: [
      'Form power chords on the 6th and 5th strings',
      'Move power chords up and down the fretboard',
      'Apply power chords to popular rock progressions',
      'Use palm muting for tighter rhythm'
    ],

    prerequisites: ['eg-001'],

    tips: [
      'Mute the unused strings with the side of your palm',
      'Use only downstrokes for a tighter, more aggressive sound',
      'Keep transitions smooth - slide your hand, don\'t jump',
      'Add light palm muting for "chunk" sound',
      'Experiment with how far up the neck you mute for different tones'
    ],

    commonMistakes: [
      'Hitting all 6 strings - only play the 2-3 needed',
      'Not muting strings - creates muddy sound',
      'Pressing too hard - power chords need less pressure',
      'Moving hand position completely for each chord',
      'Using too much gain - start with less distortion'
    ],

    techniques: [
      'Power chord formation',
      'Palm muting',
      'Fretboard navigation',
      'String muting',
      'Barre technique (mini-barre)',
      'Downstroke economy'
    ],

    exercises: [
      {
        title: 'E5 to A5 Transition',
        description: 'Master the most common power chord change',
        steps: [
          'Form E5 (7th fret A string, 9th fret D string)',
          'Strum with palm muting: chunk-chunk-chunk-chunk',
          'Move to A5 (5th fret E string, 7th fret A string)',
          'Same palm-muted rhythm',
          'Practice switching for 5 minutes'
        ],
        tempo: 120,
        duration: 600,
        difficulty: 'MEDIUM'
      },
      {
        title: 'Classic Rock Progression',
        description: 'Play a timeless power chord sequence',
        steps: [
          'Progression: E5 - G5 - A5 - C5',
          'Each chord: 4 downstrokes',
          'Use palm muting throughout',
          'Metronome at 100 BPM',
          'Increase to 140 BPM as you improve'
        ],
        tempo: 100,
        duration: 720,
        difficulty: 'HARD'
      }
    ],

    xpReward: 100
  }
];

// ===================
// PIANO LESSONS
// ===================

export const PIANO_LESSONS: LessonContent[] = [
  {
    id: 'p-001',
    title: 'Piano Basics: Keys, Posture & Middle C',
    description: 'Learn the layout of the piano and proper technique from day one',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'BEGINNER',
    estimatedTime: 20,
    pathId: 'piano-beginner',
    order: 1,
    xpReward: 50,

    theory: `The piano is a 88-key instrument with a logical, repeating pattern. Understanding this pattern unlocks the entire keyboard.

**The Pattern:**
The piano repeats a 12-note pattern (octave) across its range:
C - C# - D - D# - E - F - F# - G - G# - A - A# - B

Black keys are "sharps (#)" going up, or "flats (♭)" going down.

**Finding Middle C:**
Look for the pair of black keys near the center of the keyboard. The white key immediately to the left is Middle C (C4). This is your home base.

**Finger Numbering:**
- Thumb = 1
- Index = 2
- Middle = 3
- Ring = 4
- Pinky = 5`,

    objectives: [
      'Identify all white and black keys',
      'Locate Middle C instantly',
      'Achieve proper sitting posture and hand position',
      'Understand finger numbering system'
    ],

    tips: [
      'Sit at the edge of the bench with feet flat on floor',
      'Elbows should be at keyboard height, slightly above',
      'Curve fingers naturally, like holding a ball',
      'Keep wrists level, not drooping or raised',
      'Relax shoulders - tension travels down to fingers'
    ],

    commonMistakes: [
      'Sitting too low or too high - adjust bench height',
      'Flat fingers - keep them curved',
      'Tense shoulders and arms',
      'Wrists too low or too high',
      'Looking at hands too much - develop muscle memory'
    ],

    techniques: [
      'Proper bench positioning',
      'Hand curvature',
      'Wrist alignment',
      'Finger independence',
      'Key depression technique'
    ],

    exercises: [
      {
        title: 'Middle C Finder',
        description: 'Locate Middle C with eyes closed',
        steps: [
          'Look at the keyboard, find Middle C',
          'Close your eyes',
          'Move hands away, then find Middle C again',
          'Repeat 10 times',
          'Goal: Find it instantly without looking'
        ],
        duration: 300,
        difficulty: 'EASY'
      },
      {
        title: 'Five-Finger Position',
        description: 'Build proper hand posture',
        steps: [
          'Place right thumb on Middle C',
          'Place fingers 2-5 on D, E, F, G',
          'Play each note slowly: C-D-E-F-G',
          'Keep hand shape curved',
          'Repeat going down: G-F-E-D-C',
          'Practice 20 times'
        ],
        tempo: 60,
        duration: 600,
        difficulty: 'EASY'
      }
    ],

    xpReward: 50
  },

  {
    id: 'p-002',
    title: 'Your First Scale: C Major',
    description: 'Master the fundamental scale that forms the basis of Western music',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'BEGINNER',
    estimatedTime: 30,
    pathId: 'piano-beginner',
    order: 2,
    xpReward: 100,

    theory: `The C Major scale is the most important scale in music. It contains no sharps or flats - only white keys - making it perfect for beginners.

**The C Major Scale:**
C - D - E - F - G - A - B - C

**Why It Matters:**
- Foundation of music theory
- Basis for understanding other scales
- Used in countless songs
- Develops finger independence and coordination

**The Formula:**
W-W-H-W-W-W-H (W=Whole step, H=Half step)
This formula works for any major scale!

**Fingering (Right Hand):**
1-2-3-(thumb under)-1-2-3-4-5

**Fingering (Left Hand):**
5-4-3-2-1-(3 over)-3-2-1`,

    objectives: [
      'Play C Major scale with both hands separately',
      'Understand whole steps and half steps',
      'Master proper fingering technique',
      'Play scale ascending and descending smoothly'
    ],

    prerequisites: ['p-001'],

    scales: ['C Major'],

    tips: [
      'Practice hands separately first, then together',
      'The thumb "tucks under" after finger 3 going up',
      'Finger 3 "crosses over" thumb going down',
      'Keep all movements smooth - no jerking',
      'Use a metronome starting at 40 BPM',
      'Gradually increase speed as fingering becomes automatic'
    ],

    commonMistakes: [
      'Lifting hand too high when crossing over/under',
      'Playing too fast before fingering is smooth',
      'Looking at hands constantly',
      'Uneven rhythm - some notes longer than others',
      'Tense fingers - stay relaxed',
      'Wrong fingering - consistency is key'
    ],

    techniques: [
      'Scale fingering',
      'Thumb crossover technique',
      'Even rhythm',
      'Hand coordination',
      'Legato playing (smooth connection)'
    ],

    exercises: [
      {
        title: 'Right Hand C Major',
        description: 'Master the ascending and descending scale',
        steps: [
          'Place thumb on C, fingers on D,E,F,G',
          'Play C-D-E with fingers 1-2-3',
          'Tuck thumb under to play F',
          'Continue G-A-B-C with fingers 2-3-4-5',
          'Reverse to descend',
          'Repeat 20 times slowly'
        ],
        tempo: 60,
        duration: 600,
        difficulty: 'MEDIUM'
      },
      {
        title: 'Left Hand C Major',
        description: 'Build left hand independence',
        steps: [
          'Start with pinky (5) on C below middle C',
          'Descend: C-B-A-G-F with 5-4-3-2-1',
          'Cross finger 3 over to E',
          'Continue D-C with fingers 2-1',
          'Reverse direction to ascend',
          'Practice until smooth'
        ],
        tempo: 60,
        duration: 600,
        difficulty: 'MEDIUM'
      },
      {
        title: 'Hands Together',
        description: 'The ultimate coordination challenge',
        steps: [
          'Both hands starting on their respective C',
          'Play scale in opposite directions (mirror)',
          'Right hand ascends while left descends',
          'Start VERY slowly (40 BPM)',
          'Goal: Both hands perfectly synchronized'
        ],
        tempo: 40,
        duration: 720,
        difficulty: 'HARD'
      }
    ],

    xpReward: 100
  }
];

// Export all lessons combined
export const ALL_LESSONS = [
  ...ACOUSTIC_GUITAR_LESSONS,
  ...ELECTRIC_GUITAR_LESSONS,
  ...PIANO_LESSONS,
];
