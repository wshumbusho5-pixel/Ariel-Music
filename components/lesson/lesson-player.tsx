'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, CheckCircle2 } from 'lucide-react';
import { usePitchDetection } from '@/lib/audio/use-pitch-detection';
import { AudioPitchDetector, checkNoteAccuracy } from '@/lib/audio/pitch-detector';
import type { Note, DetectedNote, LessonData, PracticeResult } from '@/types';

interface LessonPlayerProps {
  lesson: LessonData;
  onComplete?: (result: PracticeResult) => void;
}

export function LessonPlayer({ lesson, onComplete }: LessonPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  const [correctNotes, setCorrectNotes] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const { isListening, currentNote, startListening, stopListening } = usePitchDetection();

  const targetNotes = lesson.exercises[0]?.targetNotes || [];
  const currentTarget = targetNotes[currentNoteIndex];
  const progress = (currentNoteIndex / targetNotes.length) * 100;

  // Check if detected note matches target
  useEffect(() => {
    if (!isPlaying || !currentNote || !currentTarget) return;

    const { correct } = checkNoteAccuracy(currentNote, currentTarget);

    if (correct && currentNote.confidence > 0.85) {
      setCorrectNotes(prev => prev + 1);
      setTotalAttempts(prev => prev + 1);

      // Move to next note
      if (currentNoteIndex < targetNotes.length - 1) {
        setTimeout(() => {
          setCurrentNoteIndex(prev => prev + 1);
        }, 500);
      } else {
        // Lesson completed
        completeLesson();
      }
    }
  }, [currentNote, isPlaying, currentTarget, currentNoteIndex]);

  const startLesson = async () => {
    try {
      await startListening();
      setIsPlaying(true);
      setStartTime(Date.now());
      setCurrentNoteIndex(0);
      setCorrectNotes(0);
      setTotalAttempts(0);
      setCompleted(false);
    } catch (error) {
      console.error('Failed to start lesson:', error);
    }
  };

  const pauseLesson = () => {
    stopListening();
    setIsPlaying(false);
  };

  const resetLesson = () => {
    stopListening();
    setIsPlaying(false);
    setCurrentNoteIndex(0);
    setCorrectNotes(0);
    setTotalAttempts(0);
    setStartTime(null);
    setCompleted(false);
  };

  const completeLesson = () => {
    const duration = startTime ? (Date.now() - startTime) / 1000 : 0;
    const accuracy = (correctNotes / Math.max(totalAttempts, 1)) * 100;

    const result: PracticeResult = {
      accuracy,
      notesPlayed: totalAttempts,
      notesCorrect: correctNotes,
      averageConfidence: 0.9, // Simplified
      duration,
      xpEarned: Math.floor(accuracy * 0.5), // Simple XP calculation
    };

    setCompleted(true);
    setIsPlaying(false);
    stopListening();

    if (onComplete) {
      onComplete(result);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{lesson.title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {lesson.description}
            </p>
          </div>
          <Badge>{lesson.difficulty}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{currentNoteIndex} / {targetNotes.length} notes</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Current Target Note */}
        {!completed && currentTarget && (
          <div className="p-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg text-white text-center">
            <p className="text-sm opacity-90 mb-2">Play this note:</p>
            <div className="text-7xl font-bold">
              {currentTarget.name}
              <span className="text-4xl">{currentTarget.octave}</span>
            </div>
            <p className="text-sm opacity-75 mt-2">
              {Math.round(currentTarget.frequency)} Hz
            </p>
          </div>
        )}

        {/* Current Detection */}
        {isPlaying && currentNote && !completed && (
          <div className="p-4 bg-gray-100 rounded-lg text-center">
            <p className="text-sm text-gray-600 mb-1">You're playing:</p>
            <div className="text-3xl font-bold text-gray-800">
              {currentNote.name}
              <span className="text-xl">{currentNote.octave}</span>
            </div>
            {AudioPitchDetector.matchesNote(currentNote, currentTarget) && (
              <Badge variant="default" className="mt-2">
                Correct! ✓
              </Badge>
            )}
          </div>
        )}

        {/* Completion */}
        {completed && (
          <div className="p-6 bg-green-50 border border-green-200 rounded-lg text-center">
            <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-green-800 mb-2">
              Lesson Complete!
            </h3>
            <p className="text-green-700">
              Accuracy: {Math.round((correctNotes / totalAttempts) * 100)}%
            </p>
            <p className="text-sm text-green-600 mt-1">
              {correctNotes} / {totalAttempts} notes correct
            </p>
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-3">
          {!isPlaying && !completed && (
            <Button onClick={startLesson} className="flex-1">
              <Play className="mr-2 h-4 w-4" />
              Start Lesson
            </Button>
          )}
          {isPlaying && (
            <Button onClick={pauseLesson} variant="secondary" className="flex-1">
              <Pause className="mr-2 h-4 w-4" />
              Pause
            </Button>
          )}
          <Button onClick={resetLesson} variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold">{correctNotes}</div>
            <p className="text-xs text-muted-foreground">Correct</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{totalAttempts}</div>
            <p className="text-xs text-muted-foreground">Attempts</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">
              {totalAttempts > 0 ? Math.round((correctNotes / totalAttempts) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">Accuracy</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
