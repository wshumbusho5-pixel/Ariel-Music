// Learning paths (courses) that group lessons into structured curricula

export interface LearningPathData {
  id: string;
  title: string;
  description: string;
  category: 'GUITAR' | 'PIANO' | 'DRUMS' | 'VOCAL';
  instrumentType: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

  estimatedHours: number;
  lessonCount: number;
  skillsYouWillLearn: string[];
  prerequisites?: string[];

  imageUrl?: string;
  instructor?: string;
  rating?: number;
  enrolledCount?: number;
}

export const LEARNING_PATHS: LearningPathData[] = [
  // ==================
  // GUITAR PATHS
  // ==================
  {
    id: 'acoustic-beginner',
    title: 'Acoustic Guitar Fundamentals',
    description: 'Go from never touching a guitar to playing your first songs in 30 days. Learn proper technique, essential chords, and strumming patterns used in thousands of popular songs.',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'BEGINNER',
    estimatedHours: 15,
    lessonCount: 12,
    skillsYouWillLearn: [
      'Proper posture and hand positioning',
      'Essential open chords (G, C, D, Em, Am)',
      '5 versatile strumming patterns',
      'Smooth chord transitions',
      'Basic music theory fundamentals',
      'Reading chord charts and tabs',
      'Playing 10+ popular songs',
      'Rhythm and timing with a metronome'
    ],
    imageUrl: '/paths/acoustic-beginner.jpg',
    instructor: 'Sarah Chen',
    rating: 4.8,
    enrolledCount: 12547
  },

  {
    id: 'acoustic-intermediate',
    title: 'Acoustic Guitar: Beyond The Basics',
    description: 'Take your playing to the next level with barre chords, fingerpicking, and advanced techniques that separate good players from great ones.',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'INTERMEDIATE',
    estimatedHours: 25,
    lessonCount: 18,
    prerequisites: ['acoustic-beginner'],
    skillsYouWillLearn: [
      'Barre chords (F, B, Bm, etc.)',
      'Fingerpicking patterns',
      'Travis picking technique',
      'Advanced strumming with palm muting',
      'Playing lead guitar over chords',
      'CAGED system for fretboard mastery',
      'Minor scales and pentatonic runs',
      'Song structure and composition basics'
    ],
    imageUrl: '/paths/acoustic-intermediate.jpg',
    instructor: 'Marcus Williams',
    rating: 4.9,
    enrolledCount: 8234
  },

  {
    id: 'electric-beginner',
    title: 'Electric Guitar Essentials',
    description: 'Master the electric guitar from scratch. Learn power chords, rock riffs, and how to control your amp and effects for killer tone.',
    category: 'GUITAR',
    instrumentType: 'ELECTRIC_GUITAR',
    difficulty: 'BEGINNER',
    estimatedHours: 18,
    lessonCount: 14,
    skillsYouWillLearn: [
      'Amp settings and tone shaping',
      'Power chords and rock progressions',
      'Palm muting technique',
      'Classic rock riffs (Smoke on the Water, Iron Man)',
      'Pickup selection and guitar controls',
      'Basic soloing with pentatonic scale',
      'String bending and vibrato',
      'Using effects (distortion, delay, reverb)'
    ],
    imageUrl: '/paths/electric-beginner.jpg',
    instructor: 'Jake Morrison',
    rating: 4.7,
    enrolledCount: 15632
  },

  {
    id: 'bass-fundamentals',
    title: 'Bass Guitar Fundamentals',
    description: 'Become the backbone of any band. Learn groove, timing, and the essential techniques that make bass players invaluable.',
    category: 'GUITAR',
    instrumentType: 'BASS_GUITAR',
    difficulty: 'BEGINNER',
    estimatedHours: 16,
    lessonCount: 12,
    skillsYouWillLearn: [
      'Proper bass technique and posture',
      'Reading bass tabs and notation',
      'Root notes and building basslines',
      'Timing and playing with a drummer',
      'Slap and pop technique basics',
      'Walking basslines (jazz/blues)',
      'Octaves and fifth intervals',
      'Locking in with the kick drum'
    ],
    imageUrl: '/paths/bass-fundamentals.jpg',
    instructor: 'DeAndre Jackson',
    rating: 4.6,
    enrolledCount: 6421
  },

  // ==================
  // PIANO PATHS
  // ==================
  {
    id: 'piano-beginner',
    title: 'Piano for Complete Beginners',
    description: 'Start your piano journey right. Learn to read music, master scales and chords, and play beautiful songs from classical to pop.',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'BEGINNER',
    estimatedHours: 20,
    lessonCount: 15,
    skillsYouWillLearn: [
      'Keyboard layout and note names',
      'Proper posture and hand position',
      'Reading sheet music basics',
      'C Major scale (both hands)',
      'Basic chords (C, G, Am, F)',
      'Hand independence exercises',
      'Playing simple songs with both hands',
      'Basic music theory (rhythm, time signatures)'
    ],
    imageUrl: '/paths/piano-beginner.jpg',
    instructor: 'Emily Rodriguez',
    rating: 4.9,
    enrolledCount: 18942
  },

  {
    id: 'piano-intermediate',
    title: 'Piano Mastery: Intermediate Techniques',
    description: 'Develop advanced technique, learn complex pieces, and understand music theory at a deeper level.',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'INTERMEDIATE',
    estimatedHours: 30,
    lessonCount: 20,
    prerequisites: ['piano-beginner'],
    skillsYouWillLearn: [
      'All major and minor scales',
      'Chord inversions and voicings',
      'Arpeggios and broken chords',
      'Playing by ear',
      'Improvisation basics',
      'Classical pieces (Mozart, Beethoven)',
      'Jazz chord progressions (ii-V-I)',
      'Pedal technique (sustain, soft, sostenuto)'
    ],
    imageUrl: '/paths/piano-intermediate.jpg',
    instructor: 'Professor David Kim',
    rating: 4.8,
    enrolledCount: 11234
  },

  {
    id: 'jazz-piano',
    title: 'Jazz Piano Fundamentals',
    description: 'Explore the world of jazz piano. Learn complex chords, improvisation, and the swing feel that defines jazz.',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'ADVANCED',
    estimatedHours: 35,
    lessonCount: 22,
    prerequisites: ['piano-intermediate'],
    skillsYouWillLearn: [
      'Jazz chord voicings (7ths, 9ths, 13ths)',
      'ii-V-I progressions in all keys',
      'Blues scales and licks',
      'Comping and accompaniment',
      'Modal improvisation',
      'Bebop scales and lines',
      'Reharmonization techniques',
      'Playing standards (Autumn Leaves, Blue in Green)'
    ],
    imageUrl: '/paths/jazz-piano.jpg',
    instructor: 'Marcus Taylor',
    rating: 4.9,
    enrolledCount: 7821
  },

  // ==================
  // DRUMS PATHS
  // ==================
  {
    id: 'drums-beginner',
    title: 'Drumming Fundamentals',
    description: 'Learn the rhythmic foundation of music. Master basic beats, fills, and the coordination to keep any band in time.',
    category: 'DRUMS',
    instrumentType: 'DRUMS',
    difficulty: 'BEGINNER',
    estimatedHours: 14,
    lessonCount: 12,
    skillsYouWillLearn: [
      'Proper stick grip and posture',
      'Reading drum notation',
      'Basic rock beat patterns',
      'Hi-hat, snare, kick drum coordination',
      'Simple fills and transitions',
      'Playing with a metronome',
      'Building speed and endurance',
      'Dynamic control (loud/soft playing)'
    ],
    imageUrl: '/paths/drums-beginner.jpg',
    instructor: 'Tommy Brennan',
    rating: 4.7,
    enrolledCount: 9156
  },

  {
    id: 'drums-rock',
    title: 'Rock Drumming Mastery',
    description: 'Become a powerhouse rock drummer. Learn iconic beats, fills, and develop the stamina for high-energy performances.',
    category: 'DRUMS',
    instrumentType: 'DRUMS',
    difficulty: 'INTERMEDIATE',
    estimatedHours: 22,
    lessonCount: 16,
    prerequisites: ['drums-beginner'],
    skillsYouWillLearn: [
      'Classic rock beats (Led Zeppelin, AC/DC style)',
      'Double bass drum technique',
      'Ghost notes and dynamics',
      'Paradiddles and rudiments',
      'Crash and ride cymbal patterns',
      'Building impressive fills',
      'Playing along with rock songs',
      'Independence exercises (hands vs feet)'
    ],
    imageUrl: '/paths/drums-rock.jpg',
    instructor: 'Alex Martinez',
    rating: 4.8,
    enrolledCount: 6734
  }
];

// Helper functions
export function getLearningPathById(id: string): LearningPathData | undefined {
  return LEARNING_PATHS.find(path => path.id === id);
}

export function getLearningPathsByInstrument(instrumentType: string): LearningPathData[] {
  return LEARNING_PATHS.filter(path => path.instrumentType === instrumentType);
}

export function getLearningPathsByCategory(category: string): LearningPathData[] {
  return LEARNING_PATHS.filter(path => path.category === category);
}

export function getLearningPathsByDifficulty(difficulty: string): LearningPathData[] {
  return LEARNING_PATHS.filter(path => path.difficulty === difficulty);
}
