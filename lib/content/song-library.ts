// Song library with tabs, chords, and backing tracks

export interface SongData {
  id: string;
  title: string;
  artist: string;
  category: 'GUITAR' | 'PIANO' | 'DRUMS';
  instrumentType: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

  // Song metadata
  genre: string;
  bpm: number;
  key: string;
  duration: number; // seconds
  year?: number;

  // Content
  chords: string[];
  chordProgression?: string;
  tabs?: string;
  lyrics?: string;

  // Learning aids
  techniques: string[];
  tips: string[];
  requiredSkills: string[];

  // Media
  thumbnailUrl?: string;
  audioUrl?: string;
  videoUrl?: string;

  // Gamification
  requiredLevel: number;
  xpReward: number;
  popularity: number;
  isFeatured: boolean;
}

// ==================
// ACOUSTIC GUITAR SONGS
// ==================

export const ACOUSTIC_GUITAR_SONGS: SongData[] = [
  {
    id: 'ag-song-001',
    title: 'Wonderwall',
    artist: 'Oasis',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'BEGINNER',
    genre: 'Rock',
    bpm: 87,
    key: 'F# minor',
    duration: 258,
    year: 1995,

    chords: ['Em7', 'G', 'Dsus4', 'A7sus4'],
    chordProgression: 'Em7 - G - Dsus4 - A7sus4 (repeats)',

    tabs: `Intro/Verse:
e|---3---3---3---3---|---3---3---3---3---|
B|---3---3---3---3---|---3---3---3---3---|
G|---0---0---0---0---|---2---2---0---0---|
D|---2---2---2---2---|---0---0---2---2---|
A|---2---2---2---2---|---2---2---0---0---|
E|---0---0---0---0---|---3---3---x---x---|
    Em7       G        Dsus4    A7sus4`,

    techniques: [
      'Strumming patterns',
      'Chord transitions',
      'Capo use (2nd fret)',
      'Arpeggio intro'
    ],

    tips: [
      'Use a capo on the 2nd fret to match original key',
      'The strumming pattern: Down Down Up Down Up Down Up',
      'Let the chords ring out - don\'t mute between strums',
      'Focus on smooth transitions, especially to A7sus4'
    ],

    requiredSkills: [
      'Basic open chords',
      'Intermediate strumming',
      'Chord transitions'
    ],

    requiredLevel: 2,
    xpReward: 150,
    popularity: 9.5,
    isFeatured: true
  },

  {
    id: 'ag-song-002',
    title: 'Horse with No Name',
    artist: 'America',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'BEGINNER',
    genre: 'Folk Rock',
    bpm: 123,
    key: 'E minor',
    duration: 252,
    year: 1971,

    chords: ['Em', 'D6/9'],
    chordProgression: 'Em - D6/9 (entire song!)',

    tabs: `Intro/Verse (repeat throughout):
e|---0---0---0---0---|---0---0---0---0---|
B|---0---0---0---0---|---0---0---0---0---|
G|---0---0---0---0---|---2---2---2---2---|
D|---2---2---2---2---|---0---0---0---0---|
A|---2---2---2---2---|---0---0---0---0---|
E|---0---0---0---0---|---x---x---x---x---|
    Em (x4 bars)      D6/9 (x4 bars)`,

    techniques: [
      'Two-chord songs',
      'Steady rhythm',
      'Folk strumming'
    ],

    tips: [
      'One of the easiest songs ever - only 2 chords!',
      'Keep a steady, flowing rhythm',
      'D6/9 is just Em shape moved to the D string',
      'Perfect for building endurance and consistency'
    ],

    requiredSkills: [
      'Basic Em chord',
      'Simple chord transitions',
      'Steady rhythm'
    ],

    requiredLevel: 1,
    xpReward: 100,
    popularity: 8.2,
    isFeatured: false
  },

  {
    id: 'ag-song-003',
    title: 'Blackbird',
    artist: 'The Beatles',
    category: 'GUITAR',
    instrumentType: 'ACOUSTIC_GUITAR',
    difficulty: 'INTERMEDIATE',
    genre: 'Folk',
    bpm: 95,
    key: 'G Major',
    duration: 136,
    year: 1968,

    chords: ['G', 'Am7', 'G/B', 'C', 'A7', 'D7'],
    chordProgression: 'Complex fingerpicking pattern',

    tabs: `Intro (simplified):
e|---3---3---3---|---3---3---3---|
B|-----0-------0-|-----1-------1-|
G|-------0-------|-------0-------|
D|---------------|---------------|
A|---------------|---3-------3---|
E|---3-------3---|---------------|
    G              C/G

Full tabs available in lesson`,

    techniques: [
      'Fingerpicking',
      'Travis picking',
      'Hammer-ons and pull-offs',
      'Chord melody'
    ],

    tips: [
      'This is a fingerpicking masterpiece - takes time!',
      'Practice the picking pattern slowly without chords first',
      'Thumb plays bass notes, fingers play melody',
      'Use a metronome at 60 BPM, increase gradually'
    ],

    requiredSkills: [
      'Basic fingerpicking',
      'Travis picking pattern',
      'Intermediate chords',
      'Hand independence'
    ],

    requiredLevel: 5,
    xpReward: 250,
    popularity: 9.8,
    isFeatured: true
  },
];

// ==================
// PIANO SONGS
// ==================

export const PIANO_SONGS: SongData[] = [
  {
    id: 'p-song-001',
    title: 'Let It Be',
    artist: 'The Beatles',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'BEGINNER',
    genre: 'Pop/Rock',
    bpm: 76,
    key: 'C Major',
    duration: 243,
    year: 1970,

    chords: ['C', 'G', 'Am', 'F'],
    chordProgression: 'C - G - Am - F (classic progression)',

    techniques: [
      'Block chords',
      'Arpeggiated chords',
      'Simple left-hand bass',
      'Right-hand melody'
    ],

    tips: [
      'One of the best beginner piano songs',
      'Left hand plays root notes, right hand plays chords',
      'Keep a steady, relaxed tempo',
      'Focus on smooth chord transitions'
    ],

    requiredSkills: [
      'Basic chords (C, G, Am, F)',
      'Hand independence',
      'Reading basic sheet music (optional)'
    ],

    requiredLevel: 2,
    xpReward: 150,
    popularity: 9.7,
    isFeatured: true
  },

  {
    id: 'p-song-002',
    title: 'Für Elise',
    artist: 'Ludwig van Beethoven',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'INTERMEDIATE',
    genre: 'Classical',
    bpm: 72,
    key: 'A minor',
    duration: 180,
    year: 1810,

    chords: ['Am', 'E', 'C', 'G'],

    techniques: [
      'Right-hand melody',
      'Alberti bass pattern',
      'Trills',
      'Dynamic control',
      'Pedal technique'
    ],

    tips: [
      'Start with just the iconic opening theme',
      'Practice hands separately for weeks if needed',
      'The middle section is much harder than the beginning',
      'Use light touch - it\'s delicate, not aggressive',
      'Pedal sparingly to keep notes clear'
    ],

    requiredSkills: [
      'Reading sheet music',
      'Hand independence',
      'Finger dexterity',
      'Basic scales'
    ],

    requiredLevel: 6,
    xpReward: 300,
    popularity: 9.9,
    isFeatured: true
  },

  {
    id: 'p-song-003',
    title: 'Someone Like You',
    artist: 'Adele',
    category: 'PIANO',
    instrumentType: 'PIANO',
    difficulty: 'BEGINNER',
    genre: 'Pop Ballad',
    bpm: 67,
    key: 'A Major',
    duration: 285,
    year: 2011,

    chords: ['A', 'C#m', 'F#m', 'D'],
    chordProgression: 'A - E/G# - F#m - D (I - V - vi - IV)',

    techniques: [
      'Arpeggiated chords',
      'Broken chord patterns',
      'Pedal technique',
      'Dynamic expression'
    ],

    tips: [
      'Perfect for learning arpeggios',
      'Right hand plays broken chords: 1-5-3-5 pattern',
      'Left hand plays root notes on beats 1 and 3',
      'Use sustain pedal to connect chords smoothly',
      'Focus on emotional expression, not just notes'
    ],

    requiredSkills: [
      'Basic chords',
      'Arpeggio patterns',
      'Pedal control',
      'Hand independence'
    ],

    requiredLevel: 3,
    xpReward: 175,
    popularity: 9.4,
    isFeatured: true
  },
];

// ==================
// ELECTRIC GUITAR SONGS
// ==================

export const ELECTRIC_GUITAR_SONGS: SongData[] = [
  {
    id: 'eg-song-001',
    title: 'Smoke on the Water',
    artist: 'Deep Purple',
    category: 'GUITAR',
    instrumentType: 'ELECTRIC_GUITAR',
    difficulty: 'BEGINNER',
    genre: 'Hard Rock',
    bpm: 112,
    key: 'G minor',
    duration: 340,
    year: 1972,

    chords: [],  // It's a riff, not chords
    chordProgression: 'Iconic riff in fourths',

    tabs: `The Legendary Riff:
e|-------------------------|
B|-------------------------|
G|-------------------------|
D|-------------------------|
A|---0-3-5--0-3-6-5--0-3-5-3-0--|
E|---0-3-5--0-3-6-5--0-3-5-3-0--|

Play with palm muting and distortion`,

    techniques: [
      'Power chords (fourths)',
      'Palm muting',
      'Alternate picking',
      'Distortion control'
    ],

    tips: [
      'The most famous guitar riff in history!',
      'Play both notes together (fourths interval)',
      'Use downstrokes only for heavier sound',
      'Medium distortion - not too much',
      'Palm mute lightly for "chunk" sound'
    ],

    requiredSkills: [
      'Basic fretting',
      'Power chord concept',
      'Rhythm control'
    ],

    requiredLevel: 1,
    xpReward: 100,
    popularity: 9.9,
    isFeatured: true
  },

  {
    id: 'eg-song-002',
    title: 'Sweet Child O\' Mine',
    artist: 'Guns N\' Roses',
    category: 'GUITAR',
    instrumentType: 'ELECTRIC_GUITAR',
    difficulty: 'INTERMEDIATE',
    genre: 'Hard Rock',
    bpm: 122,
    key: 'D Major',
    duration: 356,
    year: 1987,

    chords: ['D', 'C', 'G', 'A'],
    chordProgression: 'D - C - G - D (verse)',

    tabs: `Iconic Intro Riff:
e|--------------------------------|
B|----------12-15-12-13-12--------|
G|---14-14-----------------14-----|
D|--------------------------------|
A|--------------------------------|
E|--------------------------------|

This pattern repeats and varies`,

    techniques: [
      'Legato playing',
      'String skipping',
      'Pull-offs',
      'Position shifts',
      'Clean tone technique'
    ],

    tips: [
      'One of the most recognizable intros ever',
      'Start very slowly - accuracy over speed',
      'Use pull-offs to maintain smooth flow',
      'Clean tone or light overdrive for intro',
      'Break it into small 2-3 note patterns'
    ],

    requiredSkills: [
      'String skipping',
      'Pull-offs',
      'Fretboard knowledge',
      'Position playing'
    ],

    requiredLevel: 6,
    xpReward: 300,
    popularity: 9.8,
    isFeatured: true
  },
];

// Export all songs combined
export const ALL_SONGS = [
  ...ACOUSTIC_GUITAR_SONGS,
  ...PIANO_SONGS,
  ...ELECTRIC_GUITAR_SONGS,
];

// Helper functions
export function getSongById(id: string): SongData | undefined {
  return ALL_SONGS.find(song => song.id === id);
}

export function getSongsByInstrument(instrumentType: string): SongData[] {
  return ALL_SONGS.filter(song => song.instrumentType === instrumentType);
}

export function getSongsByDifficulty(difficulty: string): SongData[] {
  return ALL_SONGS.filter(song => song.difficulty === difficulty);
}

export function getFeaturedSongs(): SongData[] {
  return ALL_SONGS.filter(song => song.isFeatured);
}

export function getSongsByLevel(userLevel: number): SongData[] {
  return ALL_SONGS.filter(song => song.requiredLevel <= userLevel)
    .sort((a, b) => b.popularity - a.popularity);
}
