// Common types for Music Mentor

export interface Note {
  name: string;        // e.g., "A", "C#", "Bb"
  octave: number;      // e.g., 4
  frequency: number;   // Hz
  duration?: number;   // milliseconds
}

export interface DetectedNote extends Note {
  confidence: number;  // 0-1
  timestamp: number;   // ms
}

export interface PracticeResult {
  accuracy: number;           // 0-100
  notesPlayed: number;
  notesCorrect: number;
  averageConfidence: number;
  duration: number;           // seconds
  xpEarned: number;
}

export interface LessonData {
  id: string;
  title: string;
  description: string;
  instrument: string;
  difficulty: string;
  targetNotes: Note[];
  exercises: ExerciseData[];
}

export interface ExerciseData {
  id: string;
  title: string;
  description: string;
  targetNotes: Note[];
  tempo: number;
  duration: number;
}

export interface UserStats {
  xp: number;
  level: number;
  streak: number;
  totalPracticeTime: number; // seconds
  lessonsCompleted: number;
  accuracy: number;          // average
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
