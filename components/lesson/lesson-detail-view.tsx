'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  Lightbulb,
  AlertTriangle,
  Trophy,
  Clock,
  Target,
  CheckCircle2,
  PlayCircle,
  Volume2
} from 'lucide-react';
import { LessonContent } from '@/lib/content/lesson-library';
import { GuitarChordDiagram, GUITAR_CHORDS } from '@/components/instruments/guitar-chord-diagram';
import { GuitarFretboard } from '@/components/instruments/guitar-fretboard';
import { PianoKeyboard, createScale, SCALES } from '@/components/instruments/piano-keyboard';

interface LessonDetailViewProps {
  lesson: LessonContent;
  onStartPractice?: () => void;
  userProgress?: {
    completed: boolean;
    accuracy: number;
    attempts: number;
  };
}

export function LessonDetailView({ lesson, onStartPractice, userProgress }: LessonDetailViewProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const isCompleted = userProgress?.completed || false;
  const accuracy = userProgress?.accuracy || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {lesson.difficulty}
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  {lesson.instrumentType.replace('_', ' ')}
                </Badge>
                {isCompleted && (
                  <Badge variant="secondary" className="bg-green-500 text-white">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Completed
                  </Badge>
                )}
              </div>
              <CardTitle className="text-3xl">{lesson.title}</CardTitle>
              <CardDescription className="text-white/90 text-lg">
                {lesson.description}
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{lesson.xpReward}</div>
              <div className="text-sm opacity-90">XP Reward</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{lesson.estimatedTime} minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span>{lesson.objectives.length} objectives</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              <span>Level {lesson.order}</span>
            </div>
          </div>

          {/* Progress Bar */}
          {userProgress && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Your Progress</span>
                <span>{Math.round(accuracy)}% accuracy</span>
              </div>
              <Progress value={accuracy} className="h-2 bg-white/20" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="theory">Theory</TabsTrigger>
          <TabsTrigger value="practice">Practice</TabsTrigger>
          <TabsTrigger value="chords">
            {lesson.category === 'PIANO' ? 'Scales' : 'Chords'}
          </TabsTrigger>
          <TabsTrigger value="tips">Tips</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Objectives */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Learning Objectives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {lesson.objectives.map((objective, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1">
                      <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm">
                        {idx + 1}
                      </div>
                    </div>
                    <span className="text-gray-700">{objective}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Prerequisites */}
          {lesson.prerequisites && lesson.prerequisites.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Prerequisites
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {lesson.prerequisites.map((prereq, idx) => (
                    <Badge key={idx} variant="outline">
                      {prereq}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Techniques Covered */}
          <Card>
            <CardHeader>
              <CardTitle>Techniques You'll Master</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {lesson.techniques.map((technique, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                  >
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">{technique}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Theory Tab */}
        <TabsContent value="theory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Music Theory & Background
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                {lesson.theory.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-4 text-gray-700 leading-relaxed whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Practice Tab */}
        <TabsContent value="practice" className="space-y-6">
          {/* Start Practice Button */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Ready to Practice?</h3>
                  <p className="text-sm text-gray-600">
                    Interactive exercises with real-time feedback
                  </p>
                </div>
                <Button size="lg" onClick={onStartPractice}>
                  <PlayCircle className="h-5 w-5 mr-2" />
                  Start Practice Session
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Exercises */}
          {lesson.exercises.map((exercise, idx) => (
            <Card key={idx}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      Exercise {idx + 1}: {exercise.title}
                    </CardTitle>
                    <CardDescription>{exercise.description}</CardDescription>
                  </div>
                  <Badge variant={
                    exercise.difficulty === 'EASY' ? 'default' :
                    exercise.difficulty === 'MEDIUM' ? 'secondary' :
                    'destructive'
                  }>
                    {exercise.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Exercise metadata */}
                <div className="flex gap-4 text-sm text-gray-600">
                  {exercise.tempo && (
                    <div className="flex items-center gap-1">
                      <Volume2 className="h-4 w-4" />
                      <span>{exercise.tempo} BPM</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{Math.round(exercise.duration / 60)} min</span>
                  </div>
                </div>

                {/* Steps */}
                <div>
                  <h4 className="font-semibold mb-3">Steps:</h4>
                  <ol className="space-y-2">
                    {exercise.steps.map((step, stepIdx) => (
                      <li key={stepIdx} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
                          {stepIdx + 1}
                        </span>
                        <span className="text-gray-700">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Chords/Scales Tab */}
        <TabsContent value="chords" className="space-y-6">
          {lesson.category === 'GUITAR' && lesson.chords && lesson.chords.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Chord Diagrams</CardTitle>
                <CardDescription>
                  Study these chord shapes and finger positions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {lesson.chords.map(chordSymbol => {
                    const chordData = GUITAR_CHORDS[chordSymbol];
                    if (!chordData) return null;
                    return (
                      <div key={chordSymbol} className="flex justify-center">
                        <GuitarChordDiagram
                          chord={chordData}
                          size="md"
                          showFingers={true}
                          showName={true}
                        />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {lesson.category === 'PIANO' && (
            <Card>
              <CardHeader>
                <CardTitle>Piano Scale</CardTitle>
                <CardDescription>
                  C Major scale - the foundation of piano playing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PianoKeyboard
                  highlightedNotes={createScale(60, SCALES.majorScale)}
                  interactive={false}
                  startOctave={3}
                  numOctaves={2}
                  showLabels={true}
                />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Tips Tab */}
        <TabsContent value="tips" className="space-y-6">
          {/* Pro Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-500" />
                Pro Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {lesson.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                    <Lightbulb className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Common Mistakes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                Common Mistakes to Avoid
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {lesson.commonMistakes.map((mistake, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{mistake}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Bottom Action Bar */}
      <Card className="sticky bottom-4 shadow-xl">
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Ready to start practicing?</p>
              <p className="text-sm text-gray-600">
                {isCompleted ? 'Practice again to improve your score' : 'Complete this lesson to earn XP'}
              </p>
            </div>
            <Button size="lg" onClick={onStartPractice}>
              <PlayCircle className="h-5 w-5 mr-2" />
              {isCompleted ? 'Practice Again' : 'Start Lesson'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
