'use client';

import { useState } from 'react';
import { Music, ChevronRight, Play, BookOpen, Star, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ALL_LESSONS, ACOUSTIC_GUITAR_LESSONS, ELECTRIC_GUITAR_LESSONS, PIANO_LESSONS } from '@/lib/content/lesson-library';
import { ALL_SONGS, ACOUSTIC_GUITAR_SONGS, PIANO_SONGS, ELECTRIC_GUITAR_SONGS } from '@/lib/content/song-library';
import { GuitarChordDiagram, GUITAR_CHORDS } from '@/components/instruments/guitar-chord-diagram';
import { PianoKeyboard, createScale, SCALES } from '@/components/instruments/piano-keyboard';
import { HandPositionGuide } from '@/components/instruments/hand-position-guide';
import { PostureGuide } from '@/components/instruments/posture-guide';
import { TechniqueGuide } from '@/components/instruments/technique-guide';
import { RhythmGuide } from '@/components/instruments/rhythm-guide';
import { MusicTheoryVisual } from '@/components/instruments/music-theory-visuals';

type View = 'library' | 'lesson' | 'song';

export default function MusicMentor() {
  const [view, setView] = useState<View>('library');
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [selectedSong, setSelectedSong] = useState<any>(null);
  const [selectedTab, setSelectedTab] = useState('overview');

  // Library View - organized like Apple Books
  if (view === 'library') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Music className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold">Music Mentor</h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Guitar Lessons Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Guitar Lessons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...ACOUSTIC_GUITAR_LESSONS, ...ELECTRIC_GUITAR_LESSONS].map(lesson => (
                <Card
                  key={lesson.id}
                  className="p-5 hover:shadow-lg transition-all cursor-pointer bg-white"
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setView('lesson');
                    setSelectedTab('overview');
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="outline">{lesson.difficulty}</Badge>
                    <Badge variant="secondary" className="text-xs">
                      {lesson.instrumentType.replace('_', ' ')}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                    {lesson.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {lesson.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{lesson.estimatedTime} min</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Piano Lessons Section */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Piano Lessons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PIANO_LESSONS.map(lesson => (
                <Card
                  key={lesson.id}
                  className="p-5 hover:shadow-lg transition-all cursor-pointer bg-white"
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setView('lesson');
                    setSelectedTab('overview');
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="outline">{lesson.difficulty}</Badge>
                    <Badge variant="secondary" className="text-xs">PIANO</Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                    {lesson.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {lesson.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{lesson.estimatedTime} min</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Popular Songs Section */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Popular Songs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {ALL_SONGS.slice(0, 8).map(song => (
                <Card
                  key={song.id}
                  className="p-5 hover:shadow-lg transition-all cursor-pointer bg-white"
                  onClick={() => {
                    setSelectedSong(song);
                    setView('song');
                  }}
                >
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-semibold">{song.popularity.toFixed(1)}</span>
                  </div>
                  <h3 className="font-semibold mb-1 line-clamp-1">{song.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{song.artist}</p>
                  <Badge variant="outline" className="text-xs">{song.genre}</Badge>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Lesson Reader View - like reading a book
  if (view === 'lesson' && selectedLesson) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="border-b sticky top-0 bg-white z-10">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Button
              variant="ghost"
              onClick={() => setView('library')}
              className="mb-3"
            >
              ← Library
            </Button>
            <div className="flex items-center gap-3 mb-4">
              <Badge>{selectedLesson.difficulty}</Badge>
              <Badge variant="outline">{selectedLesson.instrumentType.replace('_', ' ')}</Badge>
            </div>
            <h1 className="text-3xl font-bold mb-2">{selectedLesson.title}</h1>
            <p className="text-gray-600">{selectedLesson.description}</p>
          </div>

          {/* Tabs */}
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex gap-8 border-b">
              {['overview', 'theory', 'practice', 'visual'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`pb-3 px-1 font-medium capitalize transition-colors ${
                    selectedTab === tab
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-8">
          {selectedTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-bold mb-4">What You'll Learn</h2>
                <ul className="space-y-3">
                  {selectedLesson.objectives.map((obj: string, i: number) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-semibold">
                        {i + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold mb-4">Techniques Covered</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedLesson.techniques.map((tech: string, i: number) => (
                    <Badge key={i} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'theory' && (
            <div className="prose max-w-none">
              <div className="whitespace-pre-line leading-relaxed">
                {selectedLesson.theory}
              </div>
            </div>
          )}

          {selectedTab === 'practice' && (
            <div className="space-y-8">
              {selectedLesson.exercises.map((ex: any, i: number) => (
                <div key={i} className="border-l-4 border-blue-500 pl-6 py-2">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge>Exercise {i + 1}</Badge>
                    <h3 className="font-bold text-lg">{ex.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{ex.description}</p>
                  <ol className="space-y-2">
                    {ex.steps.map((step: string, j: number) => (
                      <li key={j} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-sm">
                          {j + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Pro Tips</h3>
                <ul className="space-y-3">
                  {selectedLesson.tips.map((tip: string, i: number) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-blue-600">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-4">Common Mistakes to Avoid</h3>
                <ul className="space-y-3">
                  {selectedLesson.commonMistakes.map((mistake: string, i: number) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-red-600">✗</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {selectedTab === 'visual' && (
            <div className="space-y-12">
              {/* GUITAR LESSONS */}
              {selectedLesson.category === 'GUITAR' && (
                <>
                  {/* Posture */}
                  <div>
                    <h2 className="text-xl font-bold mb-6">Body Posture</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <PostureGuide type="guitar-sitting" />
                      <PostureGuide type="standing-guitar" />
                    </div>
                  </div>

                  {/* Hand Position */}
                  <div className="border-t pt-8">
                    <h2 className="text-xl font-bold mb-6">Hand Positioning</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <HandPositionGuide type="guitar-left" size="md" />
                      <HandPositionGuide type="guitar-right" size="md" />
                    </div>
                  </div>

                  <div className="border-t pt-8">
                    <HandPositionGuide type="finger-numbering" size="md" />
                  </div>

                  {/* Strumming Techniques */}
                  <div className="border-t pt-8">
                    <h2 className="text-xl font-bold mb-6">Strumming Techniques</h2>
                    <div className="space-y-8">
                      <TechniqueGuide type="strumming-basic" size="md" />
                      <TechniqueGuide type="strumming-patterns" size="md" />
                    </div>
                  </div>

                  {/* Fingerpicking */}
                  <div className="border-t pt-8">
                    <h2 className="text-xl font-bold mb-6">Fingerpicking Techniques</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <TechniqueGuide type="fingerpicking-basic" size="md" />
                      <TechniqueGuide type="fingerpicking-travis" size="md" />
                    </div>
                  </div>

                  {/* Advanced Techniques */}
                  {selectedLesson.difficulty !== 'BEGINNER' && (
                    <div className="border-t pt-8">
                      <h2 className="text-xl font-bold mb-6">Advanced Techniques</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <TechniqueGuide type="barre-chord-technique" size="md" />
                        <TechniqueGuide type="chord-transition" size="md" />
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* PIANO LESSONS */}
              {selectedLesson.category === 'PIANO' && (
                <>
                  {/* Posture */}
                  <div>
                    <h2 className="text-xl font-bold mb-6">Proper Sitting Posture</h2>
                    <div className="flex justify-center">
                      <PostureGuide type="piano-sitting" />
                    </div>
                  </div>

                  {/* Hand Position */}
                  <div className="border-t pt-8">
                    <h2 className="text-xl font-bold mb-6">Hand & Finger Position</h2>
                    <div className="flex justify-center mb-8">
                      <HandPositionGuide type="piano-posture" size="md" />
                    </div>
                  </div>

                  <div className="border-t pt-8">
                    <HandPositionGuide type="finger-numbering" size="md" />
                  </div>

                  {/* Piano Keyboard */}
                  <div className="border-t pt-8">
                    <h2 className="text-xl font-bold mb-6">C Major Scale on Keyboard</h2>
                    <PianoKeyboard
                      highlightedNotes={createScale(60, SCALES.majorScale)}
                      interactive={false}
                      startOctave={3}
                      numOctaves={2}
                      showLabels
                    />
                  </div>
                </>
              )}

              {/* DRUMS LESSONS */}
              {selectedLesson.category === 'DRUMS' && (
                <>
                  <div>
                    <h2 className="text-xl font-bold mb-6">Drum Stick Grips</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <TechniqueGuide type="drum-grip-matched" size="md" />
                      <TechniqueGuide type="drum-grip-traditional" size="md" />
                    </div>
                  </div>
                </>
              )}

              {/* Chord Diagrams (for guitar lessons with chords) */}
              {selectedLesson.chords && selectedLesson.chords.length > 0 && (
                <div className="border-t pt-8">
                  <h2 className="text-xl font-bold mb-6">Chord Diagrams</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                    {selectedLesson.chords.map((chord: string) => {
                      const chordData = GUITAR_CHORDS[chord];
                      if (!chordData) return null;
                      return (
                        <div key={chord} className="flex justify-center">
                          <GuitarChordDiagram chord={chordData} size="md" showFingers showName />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* RHYTHM & MUSIC THEORY - Universal for all instruments */}
              <div className="border-t pt-8">
                <h2 className="text-xl font-bold mb-6">Rhythm Fundamentals</h2>
                <div className="space-y-12">
                  <RhythmGuide type="note-values" />
                  <RhythmGuide type="time-signatures" />
                  <RhythmGuide type="counting-basics" />
                  <RhythmGuide type="rest-values" />
                </div>
              </div>

              {/* ADVANCED MUSIC THEORY */}
              <div className="border-t pt-8">
                <h2 className="text-xl font-bold mb-6">Music Theory Essentials</h2>
                <div className="space-y-12">
                  <MusicTheoryVisual type="staff-notation-treble" />
                  {selectedLesson.category === 'PIANO' && (
                    <MusicTheoryVisual type="staff-notation-bass" />
                  )}
                  <MusicTheoryVisual type="major-minor-chords" />
                  <MusicTheoryVisual type="intervals" />
                  {selectedLesson.difficulty !== 'BEGINNER' && (
                    <MusicTheoryVisual type="circle-of-fifths" />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Song View
  if (view === 'song' && selectedSong) {
    return (
      <div className="min-h-screen bg-white">
        <div className="border-b sticky top-0 bg-white z-10">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Button variant="ghost" onClick={() => setView('library')} className="mb-3">
              ← Library
            </Button>
            <h1 className="text-3xl font-bold mb-1">{selectedSong.title}</h1>
            <p className="text-xl text-gray-600 mb-3">{selectedSong.artist}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>{selectedSong.genre}</span>
              <span>•</span>
              <span>{selectedSong.bpm} BPM</span>
              <span>•</span>
              <span>Key: {selectedSong.key}</span>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
          {selectedSong.chords.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-4">Chords</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {selectedSong.chords.map((chord: string) => {
                  const chordData = GUITAR_CHORDS[chord];
                  if (!chordData) {
                    return (
                      <div key={chord} className="text-center p-4 bg-gray-50 rounded">
                        <p className="font-bold text-xl">{chord}</p>
                      </div>
                    );
                  }
                  return (
                    <div key={chord} className="flex justify-center">
                      <GuitarChordDiagram chord={chordData} size="sm" showFingers showName />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {selectedSong.tabs && (
            <div>
              <h2 className="text-xl font-bold mb-4">Guitar Tabs</h2>
              <pre className="bg-gray-900 text-green-400 p-6 rounded-lg overflow-x-auto text-sm font-mono">
                {selectedSong.tabs}
              </pre>
            </div>
          )}

          <div>
            <h2 className="text-xl font-bold mb-4">Practice Tips</h2>
            <ul className="space-y-3">
              {selectedSong.tips.map((tip: string, i: number) => (
                <li key={i} className="flex gap-3 p-4 bg-blue-50 rounded-lg">
                  <span className="text-blue-600 font-bold">{i + 1}.</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
