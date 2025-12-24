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
      <div className="min-h-screen smooth-scroll" style={{ background: 'var(--pale-bg)' }}>
        {/* Header */}
        <div className="sticky top-0 z-10 backdrop-blur-xl" style={{
          background: 'rgba(255, 255, 255, 0.85)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)'
        }}>
          <div className="max-w-7xl mx-auto px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl flex items-center justify-center relative overflow-hidden" style={{
                background: 'linear-gradient(135deg, #8b7355 0%, #6d5a45 100%)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
              }}>
                <Music className="h-6 w-6" style={{ color: 'var(--warm-white)' }} />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>Ariel Music</h1>
                <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Your Personal Music Learning Studio</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Guitar Lessons Section */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Guitar Lessons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...ACOUSTIC_GUITAR_LESSONS, ...ELECTRIC_GUITAR_LESSONS].map(lesson => (
                <div
                  key={lesson.id}
                  className="book-card rounded-lg p-6 relative overflow-hidden"
                  style={{
                    background: 'var(--wood-shaving)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(245, 241, 237, 0.1)'
                  }}
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setView('lesson');
                    setSelectedTab('overview');
                  }}
                >
                  <div className="book-spine"></div>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <Badge
                        variant="outline"
                        className="border-white/20 text-white bg-black/20 text-sm font-semibold"
                      >
                        {lesson.difficulty}
                      </Badge>
                      <Badge
                        className="text-sm bg-white/15 text-white border-0 font-medium"
                      >
                        {lesson.instrumentType.replace('_', ' ')}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-xl mb-3 line-clamp-2" style={{ color: 'var(--warm-white)', lineHeight: '1.4' }}>
                      {lesson.title}
                    </h3>
                    <p className="text-base mb-4 line-clamp-2 leading-relaxed" style={{ color: 'rgba(250, 248, 245, 0.85)' }}>
                      {lesson.description}
                    </p>
                    <div className="flex items-center justify-between text-base" style={{ color: 'rgba(250, 248, 245, 0.75)' }}>
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        <span className="font-medium">{lesson.estimatedTime} min</span>
                      </div>
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Piano Lessons Section */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Piano Lessons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PIANO_LESSONS.map(lesson => (
                <div
                  key={lesson.id}
                  className="book-card rounded-lg p-6 relative overflow-hidden"
                  style={{
                    background: 'var(--wood-shaving)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(245, 241, 237, 0.1)'
                  }}
                  onClick={() => {
                    setSelectedLesson(lesson);
                    setView('lesson');
                    setSelectedTab('overview');
                  }}
                >
                  <div className="book-spine"></div>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <Badge
                        variant="outline"
                        className="border-white/20 text-white bg-black/20 text-sm font-semibold"
                      >
                        {lesson.difficulty}
                      </Badge>
                      <Badge className="text-sm bg-white/15 text-white border-0 font-medium">PIANO</Badge>
                    </div>
                    <h3 className="font-bold text-xl mb-3 line-clamp-2" style={{ color: 'var(--warm-white)', lineHeight: '1.4' }}>
                      {lesson.title}
                    </h3>
                    <p className="text-base mb-4 line-clamp-2 leading-relaxed" style={{ color: 'rgba(250, 248, 245, 0.85)' }}>
                      {lesson.description}
                    </p>
                    <div className="flex items-center justify-between text-base" style={{ color: 'rgba(250, 248, 245, 0.75)' }}>
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5" />
                        <span className="font-medium">{lesson.estimatedTime} min</span>
                      </div>
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Popular Songs Section */}
          <section>
            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Popular Songs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ALL_SONGS.slice(0, 8).map(song => (
                <div
                  key={song.id}
                  className="book-card rounded-lg p-5 relative overflow-hidden"
                  style={{
                    background: 'var(--wood-shaving)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(245, 241, 237, 0.1)'
                  }}
                  onClick={() => {
                    setSelectedSong(song);
                    setView('song');
                  }}
                >
                  <div className="book-spine"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="h-5 w-5 fill-yellow-300 text-yellow-300" />
                      <span className="text-base font-bold" style={{ color: 'var(--warm-white)' }}>
                        {song.popularity.toFixed(1)}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg mb-2 line-clamp-1" style={{ color: 'var(--warm-white)', lineHeight: '1.4' }}>
                      {song.title}
                    </h3>
                    <p className="text-base mb-3" style={{ color: 'rgba(250, 248, 245, 0.75)' }}>
                      {song.artist}
                    </p>
                    <Badge className="text-sm bg-white/15 text-white border-0 font-medium">
                      {song.genre}
                    </Badge>
                  </div>
                </div>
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
      <div className="min-h-screen smooth-scroll" style={{ background: 'var(--pale-bg)' }}>
        {/* Header */}
        <div className="sticky top-0 z-10 backdrop-blur-xl" style={{
          background: 'rgba(255, 255, 255, 0.85)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)'
        }}>
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Button
              variant="ghost"
              onClick={() => setView('library')}
              className="mb-3 hover:bg-black/5"
              style={{ color: 'var(--text-primary)' }}
            >
              ← Library
            </Button>
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-wood-shaving border-0 text-white">{selectedLesson.difficulty}</Badge>
              <Badge className="bg-black/5 border-black/10 text-text-primary">{selectedLesson.instrumentType.replace('_', ' ')}</Badge>
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              {selectedLesson.title}
            </h1>
            <p style={{ color: 'var(--muted-foreground)' }}>{selectedLesson.description}</p>
          </div>

          {/* Tabs */}
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex gap-8" style={{ borderBottom: '1px solid rgba(0, 0, 0, 0.08)' }}>
              {['overview', 'theory', 'practice', 'visual'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`pb-3 px-1 font-medium capitalize transition-all ${
                    selectedTab === tab
                      ? 'border-b-2'
                      : ''
                  }`}
                  style={{
                    borderColor: selectedTab === tab ? 'var(--wood-shaving)' : 'transparent',
                    color: selectedTab === tab ? 'var(--wood-dark)' : 'var(--muted-foreground)'
                  }}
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
                <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>What You'll Learn</h2>
                <ul className="space-y-3">
                  {selectedLesson.objectives.map((obj: string, i: number) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold" style={{
                        background: 'var(--wood-shaving)',
                        color: 'var(--warm-white)'
                      }}>
                        {i + 1}
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Techniques Covered</h2>
                <div className="flex flex-wrap gap-2">
                  {selectedLesson.techniques.map((tech: string, i: number) => (
                    <Badge key={i} className="bg-black/5 border-black/10 text-text-primary">{tech}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'theory' && (
            <div className="prose max-w-none">
              <div className="whitespace-pre-line leading-relaxed text-lg" style={{ color: 'var(--text-primary)' }}>
                {selectedLesson.theory}
              </div>
            </div>
          )}

          {selectedTab === 'practice' && (
            <div className="space-y-10">
              {selectedLesson.exercises.map((ex: any, i: number) => (
                <div key={i} className="pl-6 py-3" style={{ borderLeft: '4px solid var(--wood-shaving)' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <Badge className="bg-wood-shaving border-0 text-white text-base px-3 py-1">Exercise {i + 1}</Badge>
                    <h3 className="font-bold text-xl" style={{ color: 'var(--text-primary)' }}>{ex.title}</h3>
                  </div>
                  <p className="text-lg mb-5" style={{ color: 'var(--muted-foreground)' }}>{ex.description}</p>
                  <ol className="space-y-3">
                    {ex.steps.map((step: string, j: number) => (
                      <li key={j} className="flex gap-4 items-start">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-base font-semibold" style={{
                          background: 'var(--wood-shaving)',
                          color: 'var(--warm-white)'
                        }}>
                          {j + 1}
                        </span>
                        <span className="text-base leading-relaxed" style={{ color: 'var(--text-primary)', paddingTop: '2px' }}>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}

              <div className="rounded-xl p-7" style={{
                background: 'rgba(139, 115, 85, 0.08)',
                border: '1px solid rgba(139, 115, 85, 0.2)'
              }}>
                <h3 className="font-bold text-xl mb-5" style={{ color: 'var(--wood-dark)' }}>💡 Pro Tips</h3>
                <ul className="space-y-4">
                  {selectedLesson.tips.map((tip: string, i: number) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-xl" style={{ color: 'var(--wood-shaving)' }}>•</span>
                      <span className="text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl p-7" style={{
                background: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.2)'
              }}>
                <h3 className="font-bold text-xl mb-5" style={{ color: '#dc2626' }}>⚠️ Common Mistakes to Avoid</h3>
                <ul className="space-y-4">
                  {selectedLesson.commonMistakes.map((mistake: string, i: number) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-xl font-bold" style={{ color: '#dc2626' }}>✗</span>
                      <span className="text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>{mistake}</span>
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
      <div className="min-h-screen smooth-scroll" style={{ background: 'var(--pale-bg)' }}>
        <div className="sticky top-0 z-10 backdrop-blur-xl" style={{
          background: 'rgba(255, 255, 255, 0.85)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)'
        }}>
          <div className="max-w-4xl mx-auto px-6 py-4">
            <Button variant="ghost" onClick={() => setView('library')} className="mb-3 hover:bg-black/5" style={{ color: 'var(--text-primary)' }}>
              ← Library
            </Button>
            <h1 className="text-3xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{selectedSong.title}</h1>
            <p className="text-xl mb-3" style={{ color: 'var(--muted-foreground)' }}>{selectedSong.artist}</p>
            <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--muted-foreground)' }}>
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
